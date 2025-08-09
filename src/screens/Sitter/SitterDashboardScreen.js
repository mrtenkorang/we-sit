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
import { fetchAvailableBookings, fetchBookingsBySitter } from '../../store/bookingSlice';
import { fetchUserProfile } from '../../store/userSlice';
import { fetchBidsBySitter } from '../../store/bidSlice';

const SitterDashboardScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { profile } = useSelector((state) => state.user);
  const { availableBookings, bookings, loading } = useSelector((state) => state.booking);
  const { sitterBids } = useSelector((state) => state.bid);

  useEffect(() => {
    if (user?.uid) {
      dispatch(fetchUserProfile(user.uid));
      dispatch(fetchBookingsBySitter(user.uid));
      dispatch(fetchBidsBySitter(user.uid));
      if (profile?.location) {
        dispatch(fetchAvailableBookings(profile.location));
      }
    }
  }, [dispatch, user?.uid, profile?.location]);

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
      onPress={() => navigation.navigate('SitDetails', { booking: item })}
    >
      <View style={styles.bookingHeader}>
        <Text style={styles.bookingDate}>
          {new Date(item.date).toLocaleDateString()}
        </Text>
        <Text style={styles.bookingHours}>{item.hours} hours</Text>
      </View>
      <Text style={styles.bookingTime}>Starts at {item.startTime}</Text>
      <Text style={styles.bookingLocation}>{item.location}</Text>
      <Text style={styles.bookingChildren}>
        {item.children.length} child{item.children.length !== 1 ? 'ren' : ''}
      </Text>
    </TouchableOpacity>
  );

  const renderMyBookingItem = ({ item }) => (
    <TouchableOpacity
      style={styles.myBookingItem}
      onPress={() => navigation.navigate('SitDetails', { booking: item })}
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
      {item.sitterEarnings > 0 && (
        <Text style={styles.earnings}>Earnings: R{item.sitterEarnings}</Text>
      )}
    </TouchableOpacity>
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return '#28a745';
      case 'completed': return '#6c757d';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const confirmedBookings = bookings.filter(booking => booking.status === 'confirmed');
  const completedBookings = bookings.filter(booking => booking.status === 'completed');
  const pendingBids = sitterBids.filter(bid => bid.status === 'pending');

  if (!profile?.isApproved) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>
            Welcome, {profile?.firstName || 'Sitter'}!
          </Text>
          <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.pendingApproval}>
          <Text style={styles.pendingTitle}>Application Under Review</Text>
          <Text style={styles.pendingText}>
            Your sitter application is currently being reviewed by our team. 
            You'll be notified once your account is approved and you can start accepting bookings.
          </Text>
          <TouchableOpacity
            style={styles.actionButtonSecondary}
            onPress={() => navigation.navigate('SitterApplication')}
          >
            <Text style={styles.actionButtonSecondaryText}>View Application</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>
          Welcome, {profile?.firstName || 'Sitter'}!
        </Text>
        <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <TouchableOpacity
          style={styles.actionButtonSecondary}
          onPress={() => navigation.navigate('SitterProfilePage')}
        >
          <Text style={styles.actionButtonSecondaryText}>Manage Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButtonSecondary}
          onPress={() => navigation.navigate('EarningsSummary')}
        >
          <Text style={styles.actionButtonSecondaryText}>View Earnings</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bookingSummary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{availableBookings.length}</Text>
          <Text style={styles.summaryLabel}>Available Sits</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{pendingBids.length}</Text>
          <Text style={styles.summaryLabel}>Pending Bids</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryNumber}>{confirmedBookings.length}</Text>
          <Text style={styles.summaryLabel}>Confirmed</Text>
        </View>
      </View>

      <View style={styles.tabContainer}>
        <Text style={styles.sectionTitle}>Available Sits</Text>
        <FlatList
          data={availableBookings.slice(0, 3)}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No available sits in your area</Text>
          }
        />
      </View>

      <View style={styles.tabContainer}>
        <Text style={styles.sectionTitle}>My Bookings</Text>
        <FlatList
          data={bookings.slice(0, 3)}
          renderItem={renderMyBookingItem}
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
  pendingApproval: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  pendingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  pendingText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  quickActions: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  actionButtonSecondary: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginHorizontal: 5,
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
  tabContainer: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    marginBottom: 10,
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
    backgroundColor: '#f8f9fa',
  },
  myBookingItem: {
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
  bookingHours: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: 'bold',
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
  bookingChildren: {
    fontSize: 14,
    color: '#666',
  },
  earnings: {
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

export default SitterDashboardScreen;

