import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const goals = ['Serious', 'Casual', 'Friends', 'Exploring'];

export default function DatingGoalScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  const handleNext = async () => {
    try {
      await saveProfileStep({
        dating_goal: selected,
        onboarding_step: 9,
      });

      router.push('/signup/profile/zodiac');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dating goal</Text>

      {goals.map(goal => (
        <TouchableOpacity key={goal}
          style={[styles.card, selected === goal && styles.selected]}
          onPress={() => setSelected(goal)}>
          <Text style={styles.cardText}>{goal}</Text>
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
  container: { flex: 1, backgroundColor: 'black', padding: 20, justifyContent: 'center' },
  title: { color: 'white', fontSize: 28, fontWeight: '700', marginBottom: 30, textAlign: 'center' },
  card: { borderWidth: 1, borderColor: '#1E90FF', padding: 15, borderRadius: 10, marginVertical: 6 },
  selected: { backgroundColor: '#1E90FF' },
  cardText: { color: 'white', textAlign: 'center', fontSize: 16 },
  button: { marginTop: 30, backgroundColor: '#1E90FF', padding: 15, borderRadius: 30 },
  buttonText: { color: 'white', textAlign: 'center', fontSize: 18, fontWeight: '700' },
});
