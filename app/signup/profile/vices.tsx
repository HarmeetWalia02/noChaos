import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const options = ['Smoking', 'Drinking', 'Drugs', 'None'];

export default function VicesScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (item: string) => {
    setSelected(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const handleFinish = async () => {
    try {
      await saveProfileStep({
        smokes: selected.includes('Smoking'),
        drinks: selected.includes('Drinking'),
        drugs: selected.includes('Drugs'),
        onboarding_step: 11,
      });

      router.replace('/(tabs)');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vices</Text>

      {options.map(item => (
        <TouchableOpacity key={item} style={[styles.card, selected.includes(item) && styles.selected]} onPress={() => toggle(item)}>
          <Text style={styles.cardText}>{item}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={[styles.button, { opacity: selected.length ? 1 : 0.5 }]} disabled={!selected.length} onPress={handleFinish}>
        <Text style={styles.buttonText}>Finish</Text>
      </TouchableOpacity>
    </View>
  );
}
/* ================= STYLES ================= */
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
