import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const OPTIONS = ['Man', 'Woman', 'Non-binary', 'Prefer not to say'];

export default function GenderScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  const handleNext = async () => {
    try {
      await saveProfileStep({
        gender: selected,
        onboarding_step: 3,
      });

      router.push('/signup/profile/height');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How do you identify?</Text>

      {OPTIONS.map(option => (
        <TouchableOpacity key={option}
          style={[styles.card, selected === option && styles.cardSelected]}
          onPress={() => setSelected(option)}>
          <Text style={[styles.cardText, selected === option && styles.cardTextSelected]}>
            {option}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={[styles.button, { opacity: selected ? 1 : 0.5 }]}
        disabled={!selected} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', justifyContent: 'center', paddingHorizontal: 24 },
  title: { color: 'white', fontSize: 26, fontWeight: '700', marginBottom: 30, textAlign: 'center' },
  card: { borderWidth: 1, borderColor: '#333', padding: 18, borderRadius: 14, marginBottom: 14 },
  cardSelected: { borderColor: '#3b82f6', backgroundColor: '#0f172a' },
  cardText: { color: 'white', fontSize: 18, textAlign: 'center' },
  cardTextSelected: { color: '#3b82f6', fontWeight: '700' },
  button: { marginTop: 30, backgroundColor: '#3b82f6', padding: 16, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontWeight: '700', fontSize: 16 },
});
