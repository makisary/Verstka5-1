import React from 'react';
import { StyleSheet, SafeAreaView, ScrollView, View, Text } from 'react-native';

import UserAvatar from './components/UserAvatar';
import UserInfo from './components/UserInfo';
import UserSkills from './components/UserSkills';
import SubscribeButton from './components/SubscribeButton'; 
const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.headerTitle}>Профиль пользователя</Text>
        <View style={styles.card}>
          <UserAvatar />
          <UserInfo />
          <UserSkills />
          <SubscribeButton />
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0'
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center', 
    alignItems: 'center',     
    padding: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
});
export default App;