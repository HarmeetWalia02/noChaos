import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LocationScreen() {
  const router = useRouter();
  const [location, setLocation] = useState('');

  const handleNext = async () => {
    try {
      await saveProfileStep({
        location,
        onboarding_step: 8,
      });

      router.push('/signup/profile/dating-goal');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Where do you live?</Text>

      <TextInput placeholder="City, Country" placeholderTextColor="#555" style={styles.input} value={location} onChangeText={setLocation} />

      <TouchableOpacity style={[styles.button, { opacity: location ? 1 : 0.5 }]} disabled={!location} onPress={handleNext}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: '#1E90FF',
    color: 'white',
    fontSize: 18,
    paddingVertical: 10,
    marginBottom: 40,
  },
  card: {
    borderWidth: 1,
    borderColor: '#1E90FF',
    padding: 15,
    borderRadius: 10,
    marginVertical: 6,
  },
  selected: {
    backgroundColor: '#1E90FF',
  },
  cardText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#1E90FF',
    padding: 15,
    borderRadius: 30,
  },
  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },
});
