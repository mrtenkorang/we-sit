import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { confirmBooking, cancelBooking } from '../../store/bookingSlice';
import { fetchBidsByBooking } from '../../store/bidSlice';

const BookingDetailScreen = ({ route, navigation }) => {
  const { booking } = route.params;
  const dispatch = useDispatch();
  const { bids } = useSelector(state => state.bid);
  const { loading } = useSelector(state => state.booking);

  React.useEffect(() => {
    if (booking?.id) {
      dispatch(fetchBidsByBooking(booking.id));
    }
  }, [dispatch, booking?.id]);

  const handleConfirmBooking = (bidId, sitterId, proposedRate) => {
    Alert.alert(
      'Confirm Booking',
      `Are you sure you want to confirm this booking with this sitter for R${proposedRate}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: async () => {
            try {
              // Assuming a fixed commission for now, e.g., 20%
              const commission = proposedRate * 0.20;
              await dispatch(confirmBooking({ bookingId: booking.id, sitterId, totalAmount: proposedRate, commission })).unwrap();
              Alert.alert('Success', 'Booking confirmed!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
            } catch (error) {
              Alert.alert('Error', 'Failed to confirm booking: ' + error.message);
            }
          },
        },
      ]
    );
  };

  const handleCancelBooking = () => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes',
          onPress: async () => {
            try {
              await dispatch(cancelBooking(booking.id)).unwrap();
              Alert.alert('Success', 'Booking cancelled.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
            } catch (error) {
              Alert.alert('Error', 'Failed to cancel booking: ' + error.message);
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Booking Details</Text>
        <Text style={styles.detailText}>Date: {new Date(booking.date).toLocaleDateString()}</Text>
        <Text style={styles.detailText}>Time: {booking.startTime}</Text>
        <Text style={styles.detailText}>Hours: {booking.hours}</Text>
        <Text style={styles.detailText}>Location: {booking.location}</Text>
        <Text style={styles.detailText}>Status: {booking.status}</Text>
        {booking.totalAmount > 0 && (
          <Text style={styles.detailText}>Total Amount: R{booking.totalAmount}</Text>
        )}

        <Text style={styles.sectionTitle}>Children:</Text>
        {booking.children.map((child, index) => (
          <Text key={index} style={styles.childText}>- {child.name} ({child.age} years old)</Text>
        ))}

        {booking.status === 'open' && (
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={handleCancelBooking} disabled={loading}>
              <Text style={styles.buttonText}>Cancel Booking</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {booking.status === 'open' && (
        <View style={styles.card}>
          <Text style={styles.title}>Sitter Bids</Text>
          {bids.length === 0 ? (
            <Text>No bids yet.</Text>
          ) : (
            bids.map((bid) => (
              <View key={bid.id} style={styles.bidItem}>
                <Text style={styles.bidText}>Proposed Rate: R{bid.proposedRate}</Text>
                <Text style={styles.bidText}>Reason: {bid.reason || 'N/A'}</Text>
                <TouchableOpacity
                  style={styles.acceptButton}
                  onPress={() => handleConfirmBooking(bid.id, bid.sitterId, bid.proposedRate)}
                  disabled={loading}
                >
                  <Text style={styles.buttonText}>Accept Bid</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 15,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
    color: '#333',
  },
  detailText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#555',
  },
  childText: {
    fontSize: 15,
    marginLeft: 10,
    color: '#666',
  },
  bidItem: {
    borderWidth: 1,
    borderColor: '#e9ecef',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    backgroundColor: '#f8f9fa',
  },
  bidText: {
    fontSize: 16,
    marginBottom: 5,
    color: '#555',
  },
  buttonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  acceptButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  cancelButton: {
    backgroundColor: '#dc3545',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default BookingDetailScreen;

