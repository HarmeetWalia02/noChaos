import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function EducationScreen() {
  const router = useRouter();
  const [education, setEducation] = useState('');

  const handleNext = async () => {
    try {
      await saveProfileStep({
        education,
        onboarding_step: 7,
      });

      router.push('/signup/profile/location');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Education</Text>

      <TextInput
        placeholder="College / Degree"
        placeholderTextColor="#555"
        style={styles.input}
        value={education}
        onChangeText={setEducation}
      />

      <TouchableOpacity style={[styles.button, { opacity: education ? 1 : 0.5 }]}
        disabled={!education} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black', padding: 20, justifyContent: 'center' },
  title: { color: 'white', fontSize: 28, fontWeight: '700', marginBottom: 30, textAlign: 'center' },
  input: { borderBottomWidth: 2, borderBottomColor: '#1E90FF', color: 'white', fontSize: 18, paddingVertical: 10, marginBottom: 40 },
  button: { marginTop: 30, backgroundColor: '#1E90FF', padding: 15, borderRadius: 30 },
  buttonText: { color: 'white', textAlign: 'center', fontSize: 18, fontWeight: '700' },
});
