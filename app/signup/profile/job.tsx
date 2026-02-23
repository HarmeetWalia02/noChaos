import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function JobScreen() {
  const router = useRouter();
  const [job, setJob] = useState('');

  const handleNext = async () => {
    try {
      await saveProfileStep({
        job,
        onboarding_step: 6,
      });

      router.push('/signup/profile/education');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>What do you do?</Text>

      <TextInput placeholder="Your job / profession" placeholderTextColor="#666" value={job} onChangeText={setJob} style={styles.input} />

      <TouchableOpacity style={[styles.button, { opacity: job.trim() ? 1 : 0.4 }]} disabled={!job.trim()} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}


/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    padding: 24,
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 30,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1.5,
    borderColor: '#1E90FF',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 18,
    marginBottom: 40,
  },

  button: {
    backgroundColor: '#1E90FF',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
