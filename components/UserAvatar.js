import React from 'react';
import { Image, StyleSheet } from 'react-native';

const UserAvatar = () => {
  return (
    <Image
      style={styles.avatar}
      source={{ uri: 'https://i.postimg.cc/0jwZXvF9/image.png' }}
    />
  );
};
const styles = StyleSheet.create({
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
});
export default UserAvatar;