import { getMyPrompts, savePrompt } from '@/services/promptApi';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';


import {
  ScrollView,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ProfileStyles as styles } from '../../../styles/ProfileStyles';

/* ---------------------------
   PROMPT MASTER DATA
--------------------------- */
const PROMPT_CATEGORIES: Record<string, string[]> = {
  Myself: [
    'A perfect weekend for me looks like…',
    'Something people misunderstand about me…',
    'One value I live by…',
  ],
  'Date Ideas': [
    'An ideal first date would be…',
    'The most spontaneous thing I’d do on a date…',
  ],
  Food: [
    'My comfort food will always be…',
    'A dish I can never say no to…',
  ],
  Clubbing: [
    'My kind of night out looks like…',
    'The song that gets me on the dance floor…',
  ],
};

/* ---------------------------
   TYPES
--------------------------- */
type Prompt = {
  id: string;
  category: string;
  question: string;
  answer: string;
  is_visible: boolean;
};

export default function PromptEditorScreen() {
  const router = useRouter();

  const [activeCategory, setActiveCategory] =
    useState<string>('Myself');

  const [prompts, setPrompts] = useState<Prompt[]>([]);

  /* ---------------------------
     HELPERS
  --------------------------- */

  const addPrompt = (question: string) => {
    const alreadyExists = prompts.some(
      p =>
        p.category === activeCategory &&
        p.question === question
    );

    if (alreadyExists) return;

    setPrompts(prev => [
      {
        id: Date.now().toString(),
        category: activeCategory,
        question,
        answer: '',
        is_visible: true,
      },
      ...prev,
    ]);
  };

 const updatePrompt = async (
  id: string,
  updates: Partial<Prompt>
) => {
  setPrompts(prev =>
    prev.map(p =>
      p.id === id ? { ...p, ...updates } : p
    )
  );

  const prompt = prompts.find(p => p.id === id);
  if (!prompt) return;

  try {
    await savePrompt({
      category: prompt.category,
      question: prompt.question,
      answer: updates.answer ?? prompt.answer,
      is_visible:
        updates.is_visible ?? prompt.is_visible,
    });
  } catch (e) {
    console.error('Prompt save failed', e);
  }
};

  const categoryPrompts = prompts.filter(
    p => p.category === activeCategory
  );

  /* ---------------------------
     UI
  --------------------------- */



  useEffect(() => {
  const loadPrompts = async () => {
    try {
      const data = await getMyPrompts();

      setPrompts(
        data.map((p: any) => ({
          id: `${p.category}-${p.question}`,
          category: p.category,
          question: p.question,
          answer: p.answer || '',
          isVisible: Boolean(p.is_visible),
        }))
      );
    } catch (err) {
      console.error('Failed to load prompts:', err);
    }
  };

  loadPrompts();
}, []);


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
        <Text style={styles.username}>Your Prompts</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* CATEGORY TABS */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: 10 }}
      >
        {Object.keys(PROMPT_CATEGORIES).map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => setActiveCategory(cat)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 8,
              marginRight: 8,
              borderRadius: 20,
              backgroundColor:
                activeCategory === cat
                  ? '#1E90FF'
                  : '#222',
            }}
          >
            <Text style={{ color: 'white', fontSize: 13 }}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* AVAILABLE PROMPTS */}
        {PROMPT_CATEGORIES[activeCategory].map(q => (
          <TouchableOpacity
            key={q}
            onPress={() => addPrompt(q)}
            style={{
              padding: 14,
              borderRadius: 12,
              borderWidth: 1,
              borderColor: '#222',
              marginTop: 10,
            }}
          >
            <Text style={{ color: '#aaa' }}>{q}</Text>
          </TouchableOpacity>
        ))}

        {/* USER ANSWERS */}
        {categoryPrompts.length > 0 && (
          <Text
            style={{
              color: '#666',
              marginTop: 24,
              marginBottom: 8,
            }}
          >
            Your answers
          </Text>
        )}

        {categoryPrompts.map(prompt => (
          <View
            key={prompt.id}
            style={{
              marginTop: 16,
              padding: 14,
              borderRadius: 14,
              borderWidth: 1,
              borderColor: '#333',
            }}
          >
            <Text style={{ color: '#777', marginBottom: 6 }}>
              {prompt.question}
            </Text>

            <TextInput
              value={prompt.answer}
              onChangeText={text =>
                updatePrompt(prompt.id, {
                  answer: text,
                })
              }
              placeholder="Write your answer…"
              placeholderTextColor="#555"
              multiline
              style={{
                color: 'white',
                fontSize: 15,
                minHeight: 70,
                textAlignVertical: 'top',
              }}
            />

            {/* VISIBILITY TOGGLE */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: 10,
              }}
            >
              <Text style={{ color: '#aaa', fontSize: 13 }}>
                Visible on profile
              </Text>

              <Switch
                value={prompt.is_visible}
                onValueChange={value =>
                  updatePrompt(prompt.id, {
                    is_visible: value,
                  })
                }
                trackColor={{
                  false: '#444',
                  true: '#1E90FF',
                }}
                thumbColor="white"
              />
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
