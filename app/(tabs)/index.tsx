// app/(tabs)/index.tsx
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef } from 'react';
import {
  Animated,
  Image,
  PanResponder,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavBar from '../../components/BottomNavBar';
import TopBar from '../../components/TopBar';
import { HomeStyles as styles } from '../../styles/HomeStyles';

export default function HomeScreen() {
  const router = useRouter();
  const translateX = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 20, // horizontal swipe
      onPanResponderMove: (_, { dx }) => {
        if (dx < 0) translateX.setValue(dx); // swipe left
      },
      onPanResponderRelease: (_, { dx }) => {
        if (dx < -100) {
          // swipe enough → go to chat
          Animated.timing(translateX, {
            toValue: -300,
            duration: 200,
            useNativeDriver: true,
          }).start(() => router.push('/(tabs)/chat'));
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
        }
      },
    })
  ).current;

  const posts = [
    {
      id: 1,
      username: 'harmeet_walia',
      profilePic: 'https://randomuser.me/api/portraits/men/1.jpg',
      image:
        'https://cdn.pixabay.com/photo/2021/04/08/09/32/farm-6160560_1280.jpg',
      caption: 'Sunny day on the farm 🌞🌿',
    },
    {
      id: 2,
      username: 'green_lover',
      profilePic: 'https://randomuser.me/api/portraits/women/2.jpg',
      image:
        'https://cdn.pixabay.com/photo/2016/02/19/10/00/field-1207324_1280.jpg',
      caption: 'Nature heals everything 🌾💚',
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Animated.View
        style={[styles.container, { transform: [{ translateX }] }]}
        {...panResponder.panHandlers}
      >
        <TopBar />

        <View style={styles.topSpace} />

        <ScrollView
          contentContainerStyle={styles.feed}
          showsVerticalScrollIndicator={false}
        >
          {posts.map((post) => (
            <View key={post.id} style={styles.post}>
              <View style={styles.postHeader}>
                <TouchableOpacity onPress={() => router.push('/profile')}>
                  <Image
                    source={{ uri: post.profilePic }}
                    style={styles.profilePic}
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => router.push('/profile')}
                  style={{ flex: 1 }}
                >
                  <Text style={styles.username}>{post.username}</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.matchButton}>
                  <Text style={styles.matchButtonText}>Match+</Text>
                </TouchableOpacity>
              </View>

              <Image source={{ uri: post.image }} style={styles.postImage} />

              <View style={styles.actions}>
                <Ionicons
                  name="heart-outline"
                  size={26}
                  color="white"
                  style={styles.icon}
                />
                <Ionicons
                  name="flame-outline"
                  size={26}
                  color="white"
                  style={styles.icon}
                />
              </View>

              <Text style={styles.caption}>
                <Text style={styles.username}>{post.username} </Text>
                {post.caption}
              </Text>
            </View>
          ))}
        </ScrollView>
      </Animated.View>

      <BottomNavBar />
    </SafeAreaView>
  );
}
