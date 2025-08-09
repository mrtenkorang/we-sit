import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

const PaymentScreen = ({ route, navigation }) => {
  const { booking, totalAmount } = route.params;
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      // Here you would integrate with Payfast or your payment provider
      // For now, we'll simulate a payment process
      
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real app, you would:
      // 1. Create a payment session with Payfast
      // 2. Redirect to Payfast payment page
      // 3. Handle the payment callback
      // 4. Update the booking status upon successful payment
      
      Alert.alert(
        'Payment Successful',
        'Your payment has been processed successfully. The sitter has been notified.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('ParentDashboard')
          }
        ]
      );
    } catch (error) {
      Alert.alert('Payment Failed', 'There was an error processing your payment. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const commission = totalAmount * 0.20;
  const sitterEarnings = totalAmount - commission;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Payment Summary</Text>
        
        <View style={styles.bookingDetails}>
          <Text style={styles.sectionTitle}>Booking Details</Text>
          <Text style={styles.detailText}>Date: {new Date(booking.date).toLocaleDateString()}</Text>
          <Text style={styles.detailText}>Time: {booking.startTime}</Text>
          <Text style={styles.detailText}>Duration: {booking.hours} hours</Text>
          <Text style={styles.detailText}>Location: {booking.location}</Text>
        </View>

        <View style={styles.paymentBreakdown}>
          <Text style={styles.sectionTitle}>Payment Breakdown</Text>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Sitter Rate:</Text>
            <Text style={styles.breakdownValue}>R{sitterEarnings.toFixed(2)}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>WeSit Service Fee (20%):</Text>
            <Text style={styles.breakdownValue}>R{commission.toFixed(2)}</Text>
          </View>
          <View style={[styles.breakdownRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Amount:</Text>
            <Text style={styles.totalValue}>R{totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.paymentMethod}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.methodOption}>
            <Text style={styles.methodText}>💳 Secure Payment via Payfast</Text>
            <Text style={styles.methodDescription}>
              Your payment is processed securely through Payfast. 
              We accept all major credit cards and EFT.
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.payButton}
          onPress={handlePayment}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.payButtonText}>
              Pay R{totalAmount.toFixed(2)}
            </Text>
          )}
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          By proceeding with payment, you agree to WeSit's terms and conditions. 
          Your payment will be held securely until the sit is completed.
        </Text>
      </View>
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
  bookingDetails: {
    marginBottom: 25,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  detailText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
  },
  paymentBreakdown: {
    marginBottom: 25,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  breakdownLabel: {
    fontSize: 16,
    color: '#555',
  },
  breakdownValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  totalRow: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007bff',
  },
  paymentMethod: {
    marginBottom: 25,
  },
  methodOption: {
    borderWidth: 1,
    borderColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    backgroundColor: '#f8f9ff',
  },
  methodText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 5,
  },
  methodDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  payButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    padding: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  payButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  disclaimer: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default PaymentScreen;

