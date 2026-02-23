import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MatchScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Matches</Text>

        <View style={styles.matchCard}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/44.jpg' }}
            style={styles.avatar}
          />
          <View style={styles.textContainer}>
            <Text style={styles.username}>ananya_22</Text>
            <Text style={styles.matched}>Matched</Text>
          </View>
        </View>

        <View style={styles.matchCard}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/men/11.jpg' }}
            style={styles.avatar}
          />
          <View style={styles.textContainer}>
            <Text style={styles.username}>raj_singh</Text>
            <Text style={styles.matched}>Matched</Text>
          </View>
        </View>

        <View style={styles.matchCard}>
          <Image
            source={{ uri: 'https://randomuser.me/api/portraits/women/68.jpg' }}
            style={styles.avatar}
          />
          <View style={styles.textContainer}>
            <Text style={styles.username}>megha_v</Text>
            <Text style={styles.matched}>Matched</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'black',
  },
  container: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    color: '#3B82F6',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    marginTop: 10,
  },
  matchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F1F1F',
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    marginRight: 14,
  },
  textContainer: {
    flex: 1,
  },
  username: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  matched: {
    color: '#3B82F6',
    fontWeight: '500',
    marginTop: 4,
  },
});
