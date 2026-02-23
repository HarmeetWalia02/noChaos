import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function AgeScreen() {
  const router = useRouter();

  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');

  const calculateAge = () => {
    if (day.length !== 2 || month.length !== 2 || year.length !== 4) return null;

    const dob = new Date(Number(year), Number(month) - 1, Number(day));
    if (isNaN(dob.getTime())) return null;

    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age--;
    return age;
  };

  const age = calculateAge();
  const isValid = age !== null && age >= 18 && age <= 100;

  const handleNext = async () => {
    if (!isValid) return;

    try {
      await saveProfileStep({
        dob: `${year}-${month}-${day}`,
        age,
        onboarding_step: 2,
      });

      router.push('/signup/profile/height');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Text style={styles.title}>What’s your date of birth?</Text>

      <View style={styles.dobRow}>
        <TextInput placeholder="DD" placeholderTextColor="#4da3ff" keyboardType="number-pad" maxLength={2}
          value={day} onChangeText={setDay} style={styles.dobInput} />
        <TextInput placeholder="MM" placeholderTextColor="#4da3ff" keyboardType="number-pad" maxLength={2}
          value={month} onChangeText={setMonth} style={styles.dobInput} />
        <TextInput placeholder="YYYY" placeholderTextColor="#4da3ff" keyboardType="number-pad" maxLength={4}
          value={year} onChangeText={setYear} style={[styles.dobInput, { width: 110 }]} />
      </View>

      {age !== null && (
        <Text style={[styles.ageText, { color: isValid ? '#4da3ff' : '#ff4d4d' }]}>
          {isValid ? `You are ${age} years old` : 'Age must be 18+'}
        </Text>
      )}

      <TouchableOpacity style={[styles.button, { opacity: isValid ? 1 : 0.4 }]} onPress={handleNext} disabled={!isValid}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700', marginBottom: 40, textAlign: 'center' },
  dobRow: { flexDirection: 'row', gap: 14, marginBottom: 24 },
  dobInput: { width: 70, height: 55, borderBottomWidth: 2, borderColor: '#4da3ff', color: '#4da3ff', fontSize: 22, textAlign: 'center' },
  ageText: { fontSize: 16, marginBottom: 40 },
  button: { backgroundColor: '#4da3ff', paddingVertical: 14, paddingHorizontal: 60, borderRadius: 30 },
  buttonText: { color: '#000', fontSize: 16, fontWeight: '700' },
});
