import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { TopBarStyles as styles } from './TopBarStyles';
const router = useRouter();

export default function TopBar() {
  return (
    <View style={styles.container}>
      <View style={styles.leftSpace} />
      <View style={styles.rightIcons}>
        <TouchableOpacity onPress={() => router.push('/activity')}>
        <Ionicons name="heart-outline" size={28} color="white" />
      </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push('/match')}>
            <Ionicons name="flash-outline" size={28} color="white" />
        </TouchableOpacity>

      </View>
    </View>
  );
}
