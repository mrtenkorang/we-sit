import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBookingsBySitter } from '../../store/bookingSlice';

const EarningsSummaryScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { bookings, loading } = useSelector(state => state.booking);
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchBookingsBySitter(user.uid));
    }
  }, [dispatch, user?.uid]);

  const completedBookings = bookings.filter(booking => 
    booking.status === 'completed' && booking.sitterEarnings > 0
  );

  const calculateEarnings = (period) => {
    const now = new Date();
    let filteredBookings = completedBookings;

    switch (period) {
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        filteredBookings = completedBookings.filter(booking => 
          new Date(booking.date) >= weekAgo
        );
        break;
      case 'month':
        const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
        filteredBookings = completedBookings.filter(booking => 
          new Date(booking.date) >= monthAgo
        );
        break;
      case 'year':
        const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
        filteredBookings = completedBookings.filter(booking => 
          new Date(booking.date) >= yearAgo
        );
        break;
      default:
        filteredBookings = completedBookings;
    }

    return filteredBookings.reduce((total, booking) => total + booking.sitterEarnings, 0);
  };

  const getFilteredBookings = () => {
    const now = new Date();
    let filteredBookings = completedBookings;

    switch (selectedPeriod) {
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        filteredBookings = completedBookings.filter(booking => 
          new Date(booking.date) >= weekAgo
        );
        break;
      case 'month':
        const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
        filteredBookings = completedBookings.filter(booking => 
          new Date(booking.date) >= monthAgo
        );
        break;
      case 'year':
        const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
        filteredBookings = completedBookings.filter(booking => 
          new Date(booking.date) >= yearAgo
        );
        break;
      default:
        filteredBookings = completedBookings;
    }

    return filteredBookings.sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const renderBookingItem = ({ item }) => (
    <View style={styles.bookingItem}>
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingDate}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
        <Text style={styles.earnings}>+R{item.sitterEarnings.toFixed(2)}</Text>
      </View>
      <Text style={styles.bookingDetails}>
        {item.hours} hours • {item.location}
      </Text>
      <Text style={styles.totalAmount}>
        Total booking: R{item.totalAmount.toFixed(2)} (Commission: R{item.commission.toFixed(2)})
      </Text>
    </View>
  );

  const periods = [
    { key: 'all', label: 'All Time' },
    { key: 'year', label: 'This Year' },
    { key: 'month', label: 'This Month' },
    { key: 'week', label: 'This Week' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.summaryCard}>
        <Text style={styles.title}>Earnings Summary</Text>
        
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.key}
              style={[
                styles.periodButton,
                selectedPeriod === period.key && styles.periodButtonActive
              ]}
              onPress={() => setSelectedPeriod(period.key)}
            >
              <Text style={[
                styles.periodButtonText,
                selectedPeriod === period.key && styles.periodButtonTextActive
              ]}>
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.earningsDisplay}>
          <Text style={styles.earningsAmount}>
            R{calculateEarnings(selectedPeriod).toFixed(2)}
          </Text>
          <Text style={styles.earningsLabel}>
            Total Earnings ({periods.find(p => p.key === selectedPeriod)?.label})
          </Text>
        </View>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.sectionTitle}>Statistics</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{completedBookings.length}</Text>
            <Text style={styles.statLabel}>Completed Sits</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {completedBookings.length > 0 
                ? (completedBookings.reduce((total, booking) => total + booking.hours, 0) / completedBookings.length).toFixed(1)
                : '0'
              }
            </Text>
            <Text style={styles.statLabel}>Avg Hours/Sit</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              R{completedBookings.length > 0 
                ? (calculateEarnings('all') / completedBookings.length).toFixed(0)
                : '0'
              }
            </Text>
            <Text style={styles.statLabel}>Avg Earnings/Sit</Text>
          </View>
        </View>
      </View>

      <View style={styles.historyCard}>
        <Text style={styles.sectionTitle}>Earnings History</Text>
        
        <FlatList
          data={getFilteredBookings()}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              No completed bookings for the selected period
            </Text>
          }
        />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>How Earnings Work</Text>
        <Text style={styles.infoText}>
          • WeSit takes a 20% commission from each booking
        </Text>
        <Text style={styles.infoText}>
          • You receive 80% of the total booking amount
        </Text>
        <Text style={styles.infoText}>
          • Payments are processed after each completed sit
        </Text>
        <Text style={styles.infoText}>
          • You can increase your rate when bidding on bookings
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  summaryCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  periodSelector: {
    flexDirection: 'row',
    marginBottom: 25,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  periodButton: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  periodButtonActive: {
    backgroundColor: '#007bff',
  },
  periodButtonText: {
    fontSize: 14,
    color: '#666',
  },
  periodButtonTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  earningsDisplay: {
    alignItems: 'center',
  },
  earningsAmount: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 5,
  },
  earningsLabel: {
    fontSize: 16,
    color: '#666',
  },
  statsCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  historyCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bookingItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    paddingVertical: 15,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  bookingDate: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  earnings: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#28a745',
  },
  bookingDetails: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  totalAmount: {
    fontSize: 12,
    color: '#999',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 20,
    fontStyle: 'italic',
  },
  infoCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 20,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default EarningsSummaryScreen;

