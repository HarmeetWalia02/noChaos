import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomNavStyles as styles } from '../styles/BottomNavStyles';


export default function BottomNavBar() {
  const router = useRouter();

  return (
    <View style={styles.container}>
     <TouchableOpacity onPress={() => router.push('/')}>
  <Ionicons name="home-outline" size={28} color="white" />
</TouchableOpacity>

      {/* Search icon */}
      <TouchableOpacity onPress={() => router.push('/discover')}>
    <Ionicons name="search-outline" size={28} color="white" />
    </TouchableOpacity>

      {/* Post icon */}
      <TouchableOpacity>
        <Ionicons name="add-circle-outline" size={28} color="white" />
      </TouchableOpacity>

      {/* Profile icon navigates to profile */}
      <TouchableOpacity onPress={() => router.push('/profile')}>
        <Ionicons name="person-outline" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
}
