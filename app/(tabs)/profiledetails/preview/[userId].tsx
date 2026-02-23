import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getProfileById } from '@/services/profileApi';
import { getPromptsByUserId } from '@/services/promptApi';
import { followUser, getRelationshipStatus, requestMatch } from '@/services/relationshipApi';
import { ProfileStyles as styles } from '../../../../styles/ProfileStyles';

export default function ProfilePreviewScreen() {
  const router = useRouter();
  const { userId } = useLocalSearchParams<{ userId?: string }>();

  const [profile, setProfile] = useState<any>(null);
  const [prompts, setPrompts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [requested, setRequested] = useState(false);
  const [matched, setMatched] = useState(false);

  /* ================= LOAD PREVIEW ================= */
  useEffect(() => {
    if (!userId) return;

    const loadPreview = async () => {
      try {
        const profileData = await getProfileById(Number(userId));
        setProfile(profileData);

        const promptData = await getPromptsByUserId(Number(userId));
        setPrompts(promptData);

        // 🔥 Check relationship status
        const status = await getRelationshipStatus(Number(userId));

        if (status === "requested") setRequested(true);
        if (status === "match") setMatched(true);

      } catch (err) {
        console.error('Preview load error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadPreview();
  }, [userId]);

  if (loading || !profile) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: 'white', textAlign: 'center', marginTop: 40 }}>
          Loading preview…
        </Text>
      </SafeAreaView>
    );
  }

  const fullName =
    `${profile.first_name || ''} ${profile.last_name || ''}`.trim();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        
        {/* TOP BAR */}
        <View style={styles.topBar}>
          <Ionicons
            name="arrow-back"
            size={26}
            color="white"
            onPress={() => router.back()}
          />
          <Text style={styles.username}>@{profile.username}</Text>
          <View style={{ width: 26 }} />
        </View>

        {/* PREVIEW BADGE */}
        <View
          style={{
            alignSelf: 'center',
            backgroundColor: '#1E90FF',
            paddingHorizontal: 14,
            paddingVertical: 6,
            borderRadius: 20,
            marginVertical: 12,
          }}
        >
          <Text
            style={{
              color: 'white',
              fontSize: 12,
              fontWeight: '700',
              letterSpacing: 1,
            }}
          >
            PROFILE PREVIEW
          </Text>
        </View>

        {/* PROFILE CARD */}
        <View style={styles.profileRow}>
          <Image
            source={{
              uri:
                'https://ui-avatars.com/api/?background=1E90FF&color=fff&name=' +
                encodeURIComponent(fullName),
            }}
            style={[styles.profilePic, { opacity: 0.95 }]}
          />

          <View style={styles.infoSection}>
            <Text style={styles.name}>
              {fullName}
              {profile.age ? `, ${profile.age}` : ''}
            </Text>

            <Text style={styles.bio}>
              📍 {profile.location || '—'}
              {'\n'}
              💼 {profile.job || '—'}
              {'\n'}
              📏 {profile.height_ft ? `${profile.height_ft} ft` : '—'}
            </Text>

            {profile.bio && (
              <View
                style={{
                  marginTop: 12,
                  padding: 14,
                  borderRadius: 12,
                  backgroundColor: '#111',
                }}
              >
                <Text
                  style={{
                    color: '#ddd',
                    fontSize: 14,
                    lineHeight: 20,
                  }}
                >
                  {profile.bio}
                </Text>
              </View>
            )}

            {prompts.map((p, idx) => (
              <View
                key={idx}
                style={{
                  marginTop: 12,
                  padding: 14,
                  borderRadius: 12,
                  backgroundColor: '#111',
                }}
              >
                <Text style={{ color: '#777', marginBottom: 6 }}>
                  💬 {p.question}
                </Text>
                <Text style={{ color: '#ddd', lineHeight: 20 }}>
                  {p.answer}
                </Text>
              </View>
            ))}

            {/* LOCKED SECTION */}
            <View
              style={{
                marginTop: 14,
                padding: 14,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#222',
              }}
            >
              <Text style={{ color: '#777', marginBottom: 4 }}>
                🔒 Photos & Private Details
              </Text>
              <Text style={{ color: '#444' }}>
                Follow or match to unlock full profile
              </Text>
            </View>

            {/* ACTION BUTTONS */}
            <View style={[styles.buttonRow, { marginTop: 18 }]}>
              
              {/* FOLLOW BUTTON */}
              <TouchableOpacity
                style={styles.followButton}
                disabled={requested || matched}
                onPress={async () => {
                  await followUser(profile.user_id);
                  setRequested(true);
                }}
              >
                <Text style={styles.buttonText}>
                  {matched
                    ? "Matched"
                    : requested
                    ? "Requested"
                    : "Follow to Unlock Profile"}
                </Text>
              </TouchableOpacity>

              {/* MATCH BUTTON */}
              <TouchableOpacity
                style={styles.matchButton}
                disabled={matched}
                onPress={async () => {
                  await requestMatch(profile.user_id);
                  setMatched(true);
                }}
              >
                <Text style={styles.buttonText}>
                  {matched ? "Matched" : "Match for Instant Access"}
                </Text>
              </TouchableOpacity>
            </View>

            <Text
              style={{
                color: '#666',
                marginTop: 10,
                textAlign: 'center',
                fontSize: 12,
              }}
            >
              This profile is private. Only followers can see full details.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
