import { saveProfileStep } from '@/services/profileApi';
import Slider from '@react-native-community/slider';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HeightScreen() {
  const router = useRouter();
  const [height, setHeight] = useState(5.5);

  const feet = Math.floor(height);
  const inches = Math.round((height - feet) * 12);

  const handleNext = async () => {
    try {
      await saveProfileStep({
        height_ft: height,
        onboarding_step: 4,
      });

      router.push('/signup/profile/username');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How tall are you?</Text>
      <Text style={styles.heightText}>{feet} ft {inches} in</Text>

      <Slider
        style={styles.slider}
        minimumValue={4}
        maximumValue={7}
        step={0.01}
        value={height}
        onValueChange={setHeight}
        minimumTrackTintColor="#1E90FF"
        maximumTrackTintColor="#333"
        thumbTintColor="#1E90FF"
      />

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', paddingHorizontal: 24 },
  title: { fontSize: 26, fontWeight: '700', color: '#fff', textAlign: 'center', marginBottom: 20 },
  heightText: { fontSize: 34, fontWeight: '700', color: '#1E90FF', textAlign: 'center', marginBottom: 30 },
  slider: { width: '100%', height: 40, marginBottom: 40 },
  button: { backgroundColor: '#1E90FF', paddingVertical: 14, borderRadius: 30, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
