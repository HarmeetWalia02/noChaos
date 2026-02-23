import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const zodiac = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];

export default function ZodiacScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string | null>(null);

  const handleNext = async () => {
    try {
      await saveProfileStep({
        zodiac: selected,
        onboarding_step: 10,
      });

      router.push('/signup/profile/vices');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your zodiac</Text>

      <View style={styles.grid}>
        {zodiac.map(z => (
          <TouchableOpacity key={z} style={[styles.card, selected === z && styles.selected]} onPress={() => setSelected(z)}>
            <Text style={styles.cardText}>{z}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={[styles.button, { opacity: selected ? 1 : 0.5 }]} disabled={!selected} onPress={handleNext}>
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
