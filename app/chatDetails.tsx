// app/(tabs)/chatDetails.tsx
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function ChatDetails() {
  const router = useRouter();
  const params = useLocalSearchParams<{ username: string; id: string; profilePic: string }>();

  const { username, id, profilePic } = params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons
          name="arrow-back"
          size={26}
          color="white"
          onPress={() => router.back()}
        />
        <Image source={{ uri: profilePic }} style={styles.profilePic} />
        <Text style={styles.title}>{username}</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.placeholder}>
          Chat messages with {username} will appear here 💬
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 10,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    color: '#aaa',
    fontSize: 16,
  },
});
