import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { signOut } from '../../store/authSlice';
import { fetchBookingsByParent } from '../../store/bookingSlice';
import { fetchUserProfile } from '../../store/userSlice';

const ParentDashboardScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { profile } = useSelector((state) => state.user);
  const { bookings, loading } = useSelector((state) => state.booking);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchUserProfile(user.uid));
      dispatch(fetchBookingsByParent(user.uid));
    }
  }, [dispatch, user?.uid]);

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', onPress: () => dispatch(signOut()) },
      ]
    );
  };

  const renderBookingItem = ({ item }) => (
    <TouchableOpacity
      style={styles.bookingItem}
      onPress={() => navigation.navigate('BookingDetail', { booking: item })}
    >
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingDate}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
        <Text style={[styles.bookingStatus, { color: getStatusColor(item.status) }]}>
          {item.status.toUpperCase()}
        </Text>
      </View>
      <Text style={styles.bookingTime}>
        {item.startTime} - {item.hours} hours
      </Text>
      <Text style={styles.bookingLocation}>{item.location}</Text>
      {item.totalAmount > 0 && (
        <Text style={styles.bookingAmount}>R{item.totalAmount}</Text>
      )}
    </TouchableOpacity>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#ffc107';
      case 'confirmed': return '#28a745';
      case 'completed': return '#6c757d';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const upcomingBookings = bookings.filter(booking => 
    booking.status === 'confirmed' && new Date(booking.date) >= new Date()
  );

  const pastBookings = bookings.filter(booking => 
    booking.status === 'completed' || new Date(booking.date) < new Date()
  );

  const openBookings = bookings.filter(booking => booking.status === 'open');

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Welcome back, {profile?.firstName || 'Parent'}!
        </Text>
        <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('PostBooking')}
        >
          <Text style={styles.actionButtonText}>Post a New Sit</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButtonSecondary}
          onPress={() => navigation.navigate('ParentAccountSettings')}
        >
          <Text style={styles.actionButtonSecondaryText}>Account Settings</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bookingSummary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{openBookings.length}</Text>
          <Text style={styles.summaryLabel}>Open Bookings</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{upcomingBookings.length}</Text>
          <Text style={styles.summaryLabel}>Upcoming</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{pastBookings.length}</Text>
          <Text style={styles.summaryLabel}>Past Sits</Text>
        </View>
      </View>

      <View style={styles.bookingsList}>
        <Text style={styles.sectionTitle}>Recent Bookings</Text>
        <FlatList
          data={bookings.slice(0, 5)}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No bookings yet</Text>
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  signOutButton: {
    padding: 8,
  },
  signOutText: {
    color: '#dc3545',
    fontSize: 16,
  },
  quickActions: {
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  actionButton: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginBottom: 10,
  },
  actionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  actionButtonSecondary: {
    borderWidth: 1,
    borderColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
  },
  actionButtonSecondaryText: {
    color: '#007bff',
    fontSize: 16,
  },
  bookingSummary: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007bff',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  bookingsList: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  bookingItem: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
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
  bookingStatus: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  bookingTime: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  bookingLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  bookingAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#28a745',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    fontSize: 16,
    marginTop: 20,
  },
});

export default ParentDashboardScreen;

