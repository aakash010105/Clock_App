import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, TouchableOpacity } from 'react-native';

// Constants for dimensions
const screenWidth = Dimensions.get('window').width;
const imgSize = screenWidth * 0.35;

const Profile = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.profileImageContainer}>
          <Image
            style={styles.profileImage}
            source={{ uri: 'https://randomuser.me/api/portraits/men/75.jpg' }}
          />
        </View>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.name}>Aakash Jindal</Text>
        <Text style={styles.bio}>Tech Enthusiast. Innovator. Smart Device Expert.</Text>

        <View style={styles.card}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>About Me</Text>
            <Text style={styles.cardText}>I am passionate about smart technology, time management systems, and innovative solutions for modern challenges.</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.connectButton}>
          <Text style={styles.connectButtonText}>Analytics</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center', // Center content horizontally
    justifyContent: 'center', // Center content vertically
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileImage: {
    width: imgSize,
    height: imgSize,
    borderRadius: imgSize / 2,
    backgroundColor: '#2e2e2e',
    borderWidth: 4,
    borderColor: '#00e6ff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 10,
  },
  infoContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20, // Add margin to avoid overlap with profile image
  },
  name: {
    fontSize: 26,
    color: '#ffffff',
    fontWeight: 'bold',
    marginVertical: 10,
  },
  bio: {
    fontSize: 18,
    color: '#cccccc',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400, // Limit the width for larger screens
    backgroundColor: '#2e2e2e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  cardContent: {
    alignItems: 'flex-start',
  },
  cardTitle: {
    fontSize: 20,
    color: '#00e6ff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    color: '#ffffff',
  },
  connectButton: {
    backgroundColor: '#00e6ff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  connectButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Profile;

