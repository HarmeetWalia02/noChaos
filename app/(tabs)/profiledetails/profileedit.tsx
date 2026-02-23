import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getProfile, saveProfileStep } from '@/services/profileApi';

export default function EditProfileScreen() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    bio: '',
    job: '',
    location: '',
    height_ft: '',
    education: '',
    smokes: false,
    drinks: false,
  });

  /* ================= LOAD PROFILE ================= */
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        setForm({
          bio: data.bio || '',
          job: data.job || '',
          location: data.location || '',
          height_ft: data.height_ft?.toString() || '',
          education: data.education || '',
          smokes: Boolean(data.smokes),
          drinks: Boolean(data.drinks),
        });
      } catch (err) {
        console.error('Edit profile load error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  /* ================= SAVE ================= */
  const handleSave = async () => {
    try {
      setSaving(true);
      await saveProfileStep({
        ...form,
        height_ft: form.height_ft
          ? Number(form.height_ft)
          : null,
      });
      router.back();
    } catch (err) {
      console.error('Save profile error:', err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loadingText}>Loading…</Text>
      </SafeAreaView>
    );
  }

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
        <Text style={styles.title}>Edit Profile</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* BIO */}
        <Section title="About You">
          <TextInput
            style={styles.textArea}
            multiline
            placeholder="Write something that feels like you…"
            placeholderTextColor="#666"
            value={form.bio}
            onChangeText={(v) =>
              setForm({ ...form, bio: v })
            }
          />
        </Section>

        {/* BASIC INFO */}
        <Section title="Basics">
          <Input
            label="Job"
            value={form.job}
            onChange={(v) =>
              setForm({ ...form, job: v })
            }
          />
          <Input
            label="City"
            value={form.location}
            onChange={(v) =>
              setForm({ ...form, location: v })
            }
          />
          <Input
            label="Height (ft)"
            keyboardType="numeric"
            value={form.height_ft}
            onChange={(v) =>
              setForm({ ...form, height_ft: v })
            }
          />
          <Input
            label="Education"
            value={form.education}
            onChange={(v) =>
              setForm({ ...form, education: v })
            }
          />
        </Section>

        {/* LIFESTYLE */}
        <Section title="Lifestyle">
          <ToggleRow
            label="Smokes"
            value={form.smokes}
            onChange={(v) =>
              setForm({ ...form, smokes: v })
            }
          />
          <ToggleRow
            label="Drinks"
            value={form.drinks}
            onChange={(v) =>
              setForm({ ...form, drinks: v })
            }
          />
        </Section>

        {/* SAVE */}
        <TouchableOpacity
          style={styles.saveButton}
          disabled={saving}
          onPress={handleSave}
        >
          <Text style={styles.saveText}>
            {saving ? 'Saving…' : 'Save Changes'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.helper}>
          Name, username and age can’t be edited.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= COMPONENTS ================= */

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

function Input({
  label,
  value,
  onChange,
  keyboardType,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  keyboardType?: any;
}) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        value={value}
        keyboardType={keyboardType}
        onChangeText={onChange}
        placeholderTextColor="#666"
      />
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
  onChange: (v: boolean) => void;
}) {
  return (
    <View style={styles.toggleRow}>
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

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  loadingText: {
    color: 'white',
    textAlign: 'center',
    marginTop: 40,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    marginBottom: 10,
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 12,
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    color: 'white',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#111',
    borderRadius: 10,
    padding: 12,
    color: 'white',
    borderWidth: 1,
    borderColor: '#222',
  },
  textArea: {
    backgroundColor: '#111',
    borderRadius: 12,
    padding: 14,
    color: 'white',
    borderWidth: 1,
    borderColor: '#222',
    minHeight: 110,
    textAlignVertical: 'top',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  saveButton: {
    backgroundColor: '#1E90FF',
    marginHorizontal: 16,
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  helper: {
    color: '#666',
    textAlign: 'center',
    marginTop: 12,
    fontSize: 12,
  },
});
