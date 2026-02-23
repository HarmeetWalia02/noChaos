import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PrivacyScreen() {
  const router = useRouter();

  const [settings, setSettings] = useState({
    profileVisible: true,
    followersOnly: false,
    allowPreview: true,
    showPrompts: true,
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key] });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* TOP BAR */}
      <View style={styles.topBar}>
        <Ionicons
          name="arrow-back"
          size={26}
          color="white"
          onPress={() => router.back()}
        />
        <Text style={styles.title}>Privacy & Visibility</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* PROFILE VISIBILITY */}
        <Section title="Profile Visibility">
          <ToggleRow
            label="Profile visible to others"
            value={settings.profileVisible}
            onChange={() => toggle('profileVisible')}
          />
          <ToggleRow
            label="Only followers can see details"
            value={settings.followersOnly}
            onChange={() => toggle('followersOnly')}
          />
        </Section>

        {/* PREVIEW */}
        <Section title="Preview Settings">
          <ToggleRow
            label="Allow profile preview"
            value={settings.allowPreview}
            onChange={() => toggle('allowPreview')}
          />
          <Text style={styles.helper}>
            Preview shows limited profile info before follow.
          </Text>
        </Section>

        {/* PROMPTS */}
        <Section title="Prompts">
          <ToggleRow
            label="Show prompts on profile"
            value={settings.showPrompts}
            onChange={() => toggle('showPrompts')}
          />
        </Section>

        <Text style={styles.footer}>
          Changes are saved automatically.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Components ---------- */

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: () => void;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#333', true: '#1E90FF' }}
        thumbColor="white"
      />
    </View>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  scroll: {
    paddingBottom: 40,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 22,
  },
  sectionTitle: {
    color: '#888',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  label: {
    color: 'white',
    fontSize: 15,
  },
  helper: {
    color: '#666',
    fontSize: 12,
    marginTop: 6,
  },
  footer: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
  },
});
