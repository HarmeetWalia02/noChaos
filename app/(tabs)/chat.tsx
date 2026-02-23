// app/(tabs)/chat.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ChatScreen() {
  const router = useRouter();

  const chats = [
    {
      id: '1',
      username: 'harmeet_walia',
      lastMessage: 'Yo! What’s up?',
      profilePic: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
    {
      id: '2',
      username: 'green_lover',
      lastMessage: 'Loved your latest post 🌿',
      profilePic: 'https://randomuser.me/api/portraits/women/2.jpg',
    },
    {
      id: '3',
      username: 'farmer_vibes',
      lastMessage: 'Meeting tomorrow?',
      profilePic: 'https://randomuser.me/api/portraits/men/3.jpg',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with back arrow */}
      <View style={styles.header}>
        <Ionicons
          name="arrow-back"
          size={26}
          color="white"
          onPress={() => router.back()} // ✅ Go back to Home with slide animation
        />
        <Text style={styles.headerText}>Messages</Text>
        <Text style={styles.textsLabel}>Texts</Text>
      </View>

      {/* Chat List */}
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatItem}
            onPress={() =>
              router.push({
                pathname: '/chatDetails',
                params: {
                  id: item.id,
                  username: item.username,
                  profilePic: item.profilePic,
                },
              })
            }
          >
            <Image source={{ uri: item.profilePic }} style={styles.profilePic} />
            <View style={styles.chatInfo}>
              <Text style={styles.username}>{item.username}</Text>
              <Text style={styles.lastMessage}>{item.lastMessage}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.chatList}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', paddingHorizontal: 15 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 15,
  },
  headerText: { color: 'white', fontSize: 22, fontWeight: '600' },
  textsLabel: { color: '#3b82f6', fontSize: 16, fontWeight: '500' },
  chatList: { paddingBottom: 20 },
  chatItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  profilePic: { width: 55, height: 55, borderRadius: 30, marginRight: 12 },
  chatInfo: {
    flex: 1,
    borderBottomWidth: 0.5,
    borderBottomColor: '#222',
    paddingBottom: 10,
  },
  username: { color: 'white', fontSize: 16, fontWeight: '600' },
  lastMessage: { color: '#aaa', fontSize: 14, marginTop: 3 },
});
