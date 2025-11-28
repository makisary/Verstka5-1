import React from 'react';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';

const handleSubscribe = () => {
  console.log('Кнопка "Подписаться" нажата');
};

const SubscribeButton = () => {
  return (
    <TouchableOpacity 
      style={styles.subscribeButton}
      onPress={handleSubscribe}
      activeOpacity={0.7}
    >
      <Text style={styles.subscribeButtonText}>Подписаться</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  subscribeButton: {
    backgroundColor: '#000000ff',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 30,
    minWidth: 160,
  },
  subscribeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default SubscribeButton;