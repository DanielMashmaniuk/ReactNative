// components/Footer.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const Footer = () => {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}>Усі права захищені Little Lemon, 2025</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#EE9972',
  },
  text: {
    color: '#fff',
    fontSize: 14,
  },
});

export default Footer;
