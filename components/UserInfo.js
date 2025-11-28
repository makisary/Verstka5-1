import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const UserInfo = () => {
  return (
    <View style={styles.textContainer}>
      <Text style={styles.name}>Terry Davis</Text>
      <Text style={styles.title}>Senior Frontend Developer</Text>
      <Text style={styles.bio}>
        Создатель операционной системы TempleOS. Обладаю знаниями верстки
        с использованием HTML, CSS, а также Bootstrap, NodeJS и ReactNative.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  textContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    color: '#636363',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
    lineHeight: 20,
  },
});

export default UserInfo;