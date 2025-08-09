import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { createBid, checkExistingBid } from '../../store/bidSlice';

const SitDetailsScreen = ({ route, navigation }) => {
  const { booking } = route.params;
  const [proposedRate, setProposedRate] = useState('');
  const [reason, setReason] = useState('');
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { loading, hasExistingBid } = useSelector(state => state.bid);

  React.useEffect(() => {
    if (user?.uid && booking?.id) {
      dispatch(checkExistingBid({ sitterId: user.uid, bookingId: booking.id }));
    }
  }, [dispatch, user?.uid, booking?.id]);

  const handleSubmitBid = async () => {
    if (!proposedRate) {
      Alert.alert('Error', 'Please enter a proposed rate');
      return;
    }

    const rate = parseFloat(proposedRate);
    if (isNaN(rate) || rate <= 0) {
      Alert.alert('Error', 'Please enter a valid rate');
      return;
    }

    try {
      const bidData = {
        bookingId: booking.id,
        sitterId: user.uid,
        proposedRate: rate,
        reason: reason.trim(),
      };

      await dispatch(createBid(bidData)).unwrap();
      Alert.alert('Success', 'Your bid has been submitted!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to submit bid. Please try again.');
    }
  };

  const calculateEarnings = () => {
    const rate = parseFloat(proposedRate);
    if (isNaN(rate)) return 0;
    // Assuming 20% commission
    return rate * 0.8;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Sit Details</Text>
        <Text style={styles.detailText}>Date: {new Date(booking.date).toLocaleDateString()}</Text>
        <Text style={styles.detailText}>Time: {booking.startTime}</Text>
        <Text style={styles.detailText}>Duration: {booking.hours} hours</Text>
        <Text style={styles.detailText}>Location: {booking.location}</Text>

        <Text style={styles.sectionTitle}>Children:</Text>
        {booking.children.map((child, index) => (
          <Text key={index} style={styles.childText}>
            - {child.name} ({child.age} years old)
          </Text>
        ))}

        {booking.notes && (
          <>
            <Text style={styles.sectionTitle}>Additional Notes:</Text>
            <Text style={styles.notesText}>{booking.notes}</Text>
          </>
        )}
      </View>

      {booking.status === 'open' && !hasExistingBid && (
        <View style={styles.card}>
          <Text style={styles.title}>Submit Your Bid</Text>
          
          <Text style={styles.label}>Proposed Rate (R)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your rate"
            value={proposedRate}
            onChangeText={setProposedRate}
            keyboardType="numeric"
          />

          {proposedRate && (
            <Text style={styles.earningsText}>
              Your earnings (after 20% commission): R{calculateEarnings().toFixed(2)}
            </Text>
          )}

          <Text style={styles.label}>Reason for Rate Adjustment (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="e.g., Long travel distance, last-minute booking..."
            value={reason}
            onChangeText={setReason}
            multiline
            numberOfLines={3}
          />

          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmitBid}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>Submit Bid</Text>
            )}
          </TouchableOpacity>
        </View>
      )}

      {hasExistingBid && (
        <View style={styles.card}>
          <Text style={styles.title}>Bid Status</Text>
          <Text style={styles.statusText}>
            You have already submitted a bid for this booking.
          </Text>
        </View>
      )}

      {booking.status !== 'open' && (
        <View style={styles.card}>
          <Text style={styles.title}>Booking Status</Text>
          <Text style={styles.statusText}>
            This booking is no longer available for bidding.
          </Text>
          <Text style={styles.detailText}>Status: {booking.status}</Text>
          {booking.sitterEarnings > 0 && (
            <Text style={styles.earningsText}>
              Your earnings: R{booking.sitterEarnings}
            </Text>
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
    marginBottom: 3,
    color: '#666',
  },
  notesText: {
    fontSize: 15,
    color: '#666',
    fontStyle: 'italic',
    backgroundColor: '#f8f9fa',
    padding: 10,
    borderRadius: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  earningsText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 15,
    textAlign: 'center',
    backgroundColor: '#d4edda',
    padding: 10,
    borderRadius: 5,
  },
  submitButton: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default SitDetailsScreen;

