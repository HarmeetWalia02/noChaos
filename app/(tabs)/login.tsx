import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useUser } from '@/context/UserContext';
import { authStorage } from '@/services/authStorage';

export default function LoginScreen() {
  const router = useRouter();
  const { setUser } = useUser();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    try {
      const response = await fetch('http://localhost:5001/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      const { token, user, onboarding_step } = data;

      // Save token
      await authStorage.saveToken(token);

      // Save user in context
      setUser(user);

      // 🔁 Resume onboarding correctly
      switch (onboarding_step) {
        case 0:
          router.replace('/signup/profile/name');
          break;
        case 1:
          router.replace('/signup/profile/age');
          break;
        case 2:
          router.replace('/signup/profile/gender');
          break;
        case 3:
          router.replace('/signup/profile/height');
          break;
        case 4:
          router.replace('/signup/profile/username');
          break;
        case 5:
          router.replace('/signup/profile/job');
          break;
        case 6:
          router.replace('/signup/profile/education');
          break;
        case 7:
          router.replace('/signup/profile/location');
          break;
        case 8:
          router.replace('/signup/profile/dating-goal');
          break;
        case 9:
          router.replace('/signup/profile/zodiac');
          break;
        case 10:
          router.replace('/signup/profile/vices');
          break;
        default:
          router.replace('/(tabs)');
      }
    } catch (error: any) {
      Alert.alert('Login Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor="gray"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="gray"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signupButton}
        onPress={() => router.push('/signup/signupstep0')}
      >
        <Text style={styles.signupText}>Don’t have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'black',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: 'white',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#222',
    color: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#1E90FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
  },
  signupButton: {
    marginTop: 15,
    alignItems: 'center',
  },
  signupText: {
    color: '#1E90FF',
    fontSize: 16,
  },
});
