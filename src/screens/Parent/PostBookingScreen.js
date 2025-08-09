import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { createBooking } from '../../store/bookingSlice';

const PostBookingScreen = ({ navigation }) => {
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [hours, setHours] = useState('');
  const [children, setChildren] = useState([{ name: '', age: '' }]);
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { loading } = useSelector((state) => state.booking);

  const addChild = () => {
    setChildren([...children, { name: '', age: '' }]);
  };

  const removeChild = (index) => {
    if (children.length > 1) {
      const newChildren = children.filter((_, i) => i !== index);
      setChildren(newChildren);
    }
  };

  const updateChild = (index, field, value) => {
    const newChildren = [...children];
    newChildren[index][field] = value;
    setChildren(newChildren);
  };

  const handleSubmit = async () => {
    if (!date || !startTime || !hours || !location) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const validChildren = children.filter(child => child.name && child.age);
    if (validChildren.length === 0) {
      Alert.alert('Error', 'Please add at least one child');
      return;
    }

    try {
      const bookingData = {
        parentId: user.uid,
        date: new Date(date),
        startTime,
        hours: parseInt(hours),
        children: validChildren,
        location,
        notes,
      };

      await dispatch(createBooking(bookingData)).unwrap();
      Alert.alert('Success', 'Booking posted successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to post booking. Please try again.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Post a New Sit</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Date & Time</Text>
          <TextInput
            style={styles.input}
            placeholder="Date (YYYY-MM-DD)"
            value={date}
            onChangeText={setDate}
          />
          <TextInput
            style={styles.input}
            placeholder="Start Time (e.g., 18:00)"
            value={startTime}
            onChangeText={setStartTime}
          />
          <TextInput
            style={styles.input}
            placeholder="Number of Hours"
            value={hours}
            onChangeText={setHours}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Children</Text>
          {children.map((child, index) => (
            <View key={index} style={styles.childContainer}>
              <View style={styles.childInputs}>
                <TextInput
                  style={[styles.input, styles.childInput]}
                  placeholder="Child's Name"
                  value={child.name}
                  onChangeText={(value) => updateChild(index, 'name', value)}
                />
                <TextInput
                  style={[styles.input, styles.childInput]}
                  placeholder="Age"
                  value={child.age}
                  onChangeText={(value) => updateChild(index, 'age', value)}
                  keyboardType="numeric"
                />
              </View>
              {children.length > 1 && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeChild(index)}
                >
                  <Text style={styles.removeButtonText}>Remove</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
          <TouchableOpacity style={styles.addButton} onPress={addChild}>
            <Text style={styles.addButtonText}>+ Add Another Child</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Location (e.g., Sandton, Johannesburg)"
            value={location}
            onChangeText={setLocation}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Additional Notes (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Any special instructions or requirements..."
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
          />
        </View>

        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.submitButtonText}>Post Booking</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  childContainer: {
    marginBottom: 15,
  },
  childInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  childInput: {
    flex: 1,
    marginRight: 10,
    marginBottom: 5,
  },
  removeButton: {
    alignSelf: 'flex-end',
    padding: 5,
  },
  removeButtonText: {
    color: '#dc3545',
    fontSize: 14,
  },
  addButton: {
    borderWidth: 1,
    borderColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  addButtonText: {
    color: '#007bff',
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default PostBookingScreen;

