import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import React from 'react';
import { defaultStyles } from '@/constants/Styles';

const Page = () => {
  return (
    <SafeAreaView style={defaultStyles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Saved Properties</Text>
        <Text style={styles.subtitle}>Your favorite stays will appear here</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily: 'mon-b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'mon',
    color: '#6B7280',
  },
});

export default Page;
