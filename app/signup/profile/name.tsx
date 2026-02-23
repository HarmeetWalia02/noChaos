import { saveProfileStep } from '@/services/profileApi';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    Dimensions,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function NameScreen() {
  const router = useRouter();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [saving, setSaving] = useState(false);

  const line1 = useRef(new Animated.Value(0)).current;
  const line2 = useRef(new Animated.Value(0)).current;
  const line3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animate = (line: Animated.Value, delay: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(line, {
            toValue: 1,
            duration: 4000,
            useNativeDriver: true,
          }),
          Animated.timing(line, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animate(line1, 0);
    animate(line2, 1200);
    animate(line3, 2400);
  }, []);

  const handleNext = async () => {
    if (!firstName.trim()) return;

    try {
      setSaving(true);

      await saveProfileStep({
        first_name: firstName.trim(),
        last_name: lastName.trim() || null,
        onboarding_step: 1,
      });

      router.push('/signup/profile/age');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.line,
          {
            transform: [
              {
                translateX: line1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-width, width],
                }),
              },
            ],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.line,
          {
            top: height * 0.4,
            transform: [
              {
                translateY: line2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-height, height],
                }),
              },
            ],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.line,
          {
            top: height * 0.65,
            transform: [
              {
                translateX: line3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [width, -width],
                }),
              },
            ],
          },
        ]}
      />

      <View style={styles.content}>
        <Text style={styles.title}>What’s your name?</Text>

        <TextInput
          placeholder="First name"
          placeholderTextColor="#666"
          value={firstName}
          onChangeText={setFirstName}
          style={styles.input}
        />

        <TextInput
          placeholder="Last name (optional)"
          placeholderTextColor="#666"
          value={lastName}
          onChangeText={setLastName}
          style={styles.input}
        />

        <TouchableOpacity
          style={[
            styles.button,
            { opacity: firstName.trim() && !saving ? 1 : 0.5 },
          ]}
          disabled={!firstName.trim() || saving}
          onPress={handleNext}
        >
          <Text style={styles.buttonText}>
            {saving ? 'Saving…' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ================= STYLES (unchanged) ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  content: {
    width: '85%',
    zIndex: 2,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 40,
  },
  input: {
    borderBottomWidth: 1.5,
    borderBottomColor: '#1E90FF',
    color: '#fff',
    fontSize: 18,
    paddingVertical: 12,
    marginBottom: 30,
  },
  button: {
    marginTop: 40,
    backgroundColor: '#1E90FF',
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  line: {
    position: 'absolute',
    width: width * 1.5,
    height: 1,
    backgroundColor: 'rgba(30,144,255,0.35)',
  },
});
