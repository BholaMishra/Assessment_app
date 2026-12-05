import React from 'react';

import { View, Text, Image, StyleSheet } from 'react-native';

const UserCard = ({ item }) => {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.avatar}
        resizeMode="cover"
      />

      <View style={styles.details}>
        <Text style={styles.name}>{item.name || 'Unknown User'}</Text>

        <Text style={styles.info}>Age: {item.age || 'N/A'}</Text>

        <Text style={styles.city}>{item.city || 'City not available'}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 10,
    marginBottom: 12,
    borderRadius: 14,
    elevation: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#E5E7EB',
  },
  details: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#111827',
  },
  info: {
    fontSize: 14,
    color: '#4B5563',
    marginTop: 5,
  },
  city: {
    fontSize: 13,
    color: '#2563EB',
    marginTop: 4,
  },
});

export default UserCard;
