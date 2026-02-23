import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function UsernameScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const isValidUsername = /^[a-zA-Z0-9._]{3,20}$/.test(username);

  const handleNext = async () => {
    try {
      await saveProfileStep({
        username,
        onboarding_step: 5,
      });

      router.push('/signup/profile/job');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Choose a username</Text>

      <TextInput
        value={username}
        onChangeText={setUsername}
        placeholder="your.username"
        placeholderTextColor="#555"
        autoCapitalize="none"
        style={[styles.input, { borderBottomColor: isValidUsername ? '#1E90FF' : '#444' }]}
      />

      <TouchableOpacity style={[styles.button, { opacity: isValidUsername ? 1 : 0.4 }]} disabled={!isValidUsername} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}


/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
    marginBottom: 8,
  },

  subText: {
    color: '#888',
    fontSize: 15,
    marginBottom: 40,
  },

  input: {
    color: 'white',
    fontSize: 22,
    paddingVertical: 12,
    borderBottomWidth: 2,
    marginBottom: 10,
  },

  errorText: {
    color: '#ff6b6b',
    marginTop: 6,
    fontSize: 13,
  },

  button: {
    marginTop: 50,
    backgroundColor: '#1E90FF',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});
