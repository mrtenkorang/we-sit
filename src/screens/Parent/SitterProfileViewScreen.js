import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

const SitterProfileViewScreen = ({ route }) => {
  const { sitter } = route.params;

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Text key={i} style={[styles.star, i <= rating ? styles.filledStar : styles.emptyStar]}>
          ★
        </Text>
      );
    }
    return stars;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        {sitter.profilePhoto ? (
          <Image source={{ uri: sitter.profilePhoto }} style={styles.profileImage} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>
              {sitter.firstName?.[0]}{sitter.lastName?.[0]}
            </Text>
          </View>
        )}
        <Text style={styles.name}>{sitter.firstName} {sitter.lastName}</Text>
        <Text style={styles.location}>{sitter.location}</Text>
        
        <View style={styles.ratingContainer}>
          <View style={styles.stars}>
            {renderStars(Math.round(sitter.rating || 0))}
          </View>
          <Text style={styles.ratingText}>
            {sitter.rating ? sitter.rating.toFixed(1) : 'No rating'} 
            {sitter.reviewCount > 0 && ` (${sitter.reviewCount} reviews)`}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.bioText}>
          {sitter.bio || 'No bio available.'}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <Text style={styles.contactText}>Phone: {sitter.phone}</Text>
        <Text style={styles.contactText}>Email: {sitter.email}</Text>
      </View>

      {sitter.availability && Object.keys(sitter.availability).length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Availability</Text>
          {Object.entries(sitter.availability).map(([day, times]) => (
            <Text key={day} style={styles.availabilityText}>
              {day}: {times || 'Not available'}
            </Text>
          ))}
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Verification Status</Text>
        <Text style={[styles.statusText, sitter.isApproved ? styles.approved : styles.pending]}>
          {sitter.isApproved ? '✓ Verified Sitter' : 'Pending Verification'}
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
  header: {
    backgroundColor: '#fff',
    alignItems: 'center',
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  placeholderImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  placeholderText: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  location: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
  },
  ratingContainer: {
    alignItems: 'center',
  },
  stars: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  star: {
    fontSize: 20,
    marginHorizontal: 2,
  },
  filledStar: {
    color: '#ffc107',
  },
  emptyStar: {
    color: '#e9ecef',
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
  },
  section: {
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
  bioText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  contactText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 8,
  },
  availabilityText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 5,
    textTransform: 'capitalize',
  },
  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: 10,
    borderRadius: 5,
  },
  approved: {
    color: '#28a745',
    backgroundColor: '#d4edda',
  },
  pending: {
    color: '#ffc107',
    backgroundColor: '#fff3cd',
  },
});

export default SitterProfileViewScreen;

