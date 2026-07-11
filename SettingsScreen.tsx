import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SettingsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Recipe App Settings</Text>
      <Text style={styles.subtext}>Assignment 3 - Group 7</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtext: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
});

export default SettingsScreen;