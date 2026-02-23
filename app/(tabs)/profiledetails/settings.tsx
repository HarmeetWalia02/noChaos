import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileSettingsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <Ionicons
          name="arrow-back"
          size={26}
          color="white"
          onPress={() => router.back()}
        />
        <Text style={styles.title}>Profile Settings</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* SETTINGS LIST */}
      <View style={styles.list}>
        <SettingsItem
          icon="person-outline"
          label="Edit Profile Info"
          onPress={() => router.push('/profiledetails/profileedit')}
        />

        <SettingsItem
          icon="chatbubble-ellipses-outline"
          label="Prompts & Answers"
          onPress={() => router.push('/profiledetails/prompts')}
        />

        <SettingsItem
          icon="images-outline"
          label="Photos & Media"
          onPress={() => router.push('/')}
        />

        <SettingsItem
          icon="eye-outline"
          label="Privacy & Visibility"
          onPress={() => router.push('/profiledetails/privacy')}
        />
      </View>
    </SafeAreaView>
  );
}

/* ---------------------------------------------
   REUSABLE ROW
--------------------------------------------- */
function SettingsItem({
  icon,
  label,
  onPress,
}: {
  icon: any;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <View style={styles.itemLeft}>
        <Ionicons name={icon} size={22} color="#1E90FF" />
        <Text style={styles.itemText}>{label}</Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={20}
        color="#666"
      />
    </TouchableOpacity>
  );
}

/* ---------------------------------------------
   STYLES
--------------------------------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  list: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#222',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemText: {
    color: 'white',
    fontSize: 15,
  },
});
