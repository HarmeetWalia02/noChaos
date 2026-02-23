import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getProfile, getProfileById } from '@/services/profileApi';
import {
  followUser,
  getRelationshipStatus
} from '@/services/relationshipApi';
import BottomNavBar from '../../components/BottomNavBar';
import { ProfileStyles as styles } from '../../styles/ProfileStyles';

type Relationship = 'none' | 'follow' | 'requested' | 'match';

export default function ProfileScreen() {
  const router = useRouter();
  const { userId } = useLocalSearchParams<{ userId?: string }>();
  const isSelf = !userId;

  const [profile, setProfile] = useState<any>(null);
  const [relationship, setRelationship] =
    useState<Relationship>('none');
  const [loading, setLoading] = useState(true);
  const [buttonLoading, setButtonLoading] = useState(false);

  /* ================= LOAD PROFILE ================= */
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = isSelf
          ? await getProfile()
          : await getProfileById(Number(userId));

        setProfile(data);
      } catch (err) {
        console.error('Profile fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [userId, isSelf]);

  /* ================= LOAD RELATIONSHIP ================= */
  useEffect(() => {
    if (isSelf || !profile?.user_id) return;

    getRelationshipStatus(profile.user_id)
      .then(setRelationship)
      .catch(err =>
        console.error('Relationship fetch error:', err)
      );
  }, [profile, isSelf]);

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: 'white', padding: 20 }}>
          Loading profile…
        </Text>
      </SafeAreaView>
    );
  }

  if (!profile) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={{ color: 'white', padding: 20 }}>
          Profile not found
        </Text>
      </SafeAreaView>
    );
  }

  const fullName =
    `${profile.first_name || ''} ${profile.last_name || ''}`.trim();

  /* ================= HANDLE FOLLOW ================= */
  const handleFollow = async () => {
    try {
      setButtonLoading(true);

      const res = await followUser(profile.user_id);

      if (res?.message === "Follow request already exists") {
        setRelationship("requested");
      } else {
        setRelationship("requested");
      }

    } catch (err) {
      console.error("Follow error:", err);
    } finally {
      setButtonLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 90 }}>
        <View style={styles.topBar}>
          <Text style={styles.username}>
            @{profile.username || 'username'}
          </Text>
          {isSelf && (
            <Ionicons
              name="settings-outline"
              size={26}
              color="white"
              onPress={() => router.push('./profiledetails/settings')}
            />
          )}
        </View>

        <View style={styles.profileRow}>
          <Image
            source={{
              uri:
                'https://ui-avatars.com/api/?background=1E90FF&color=fff&name=' +
                encodeURIComponent(fullName || 'User'),
            }}
            style={styles.profilePic}
          />

          <View style={styles.infoSection}>
            <Text style={styles.name}>
              {fullName}
              {profile.age ? `, ${profile.age}` : ''}
            </Text>

            <Text style={styles.bio}>
              {profile.location || 'Location not added'}
              {'\n'}
              {profile.job || 'Job not added'}
            </Text>

            <View style={styles.buttonRow}>
              {isSelf && (
                <TouchableOpacity
                  style={styles.followButton}
                  onPress={() =>
                    router.push('/profiledetails/profileedit')
                  }
                >
                  <Text style={styles.buttonText}>
                    Edit Profile
                  </Text>
                </TouchableOpacity>
              )}

              {!isSelf && relationship === 'none' && (
                <>
                  <TouchableOpacity
                    style={styles.followButton}
                    onPress={handleFollow}
                    disabled={buttonLoading}
                  >
                    <Text style={styles.buttonText}>
                      {buttonLoading ? "Sending..." : "Follow"}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.matchButton}
                    onPress={() =>
                      router.push(`./profile/preview/${profile.user_id}`)
                    }
                  >
                    <Text style={styles.buttonText}>Preview</Text>
                  </TouchableOpacity>
                </>
              )}

              {!isSelf && relationship === 'requested' && (
                <TouchableOpacity
                  style={styles.followButton}
                  disabled
                >
                  <Text style={styles.buttonText}>
                    Requested
                  </Text>
                </TouchableOpacity>
              )}

              {!isSelf && relationship === 'follow' && (
                <TouchableOpacity style={styles.followButton} disabled>
                  <Text style={styles.buttonText}>
                    Following
                  </Text>
                </TouchableOpacity>
              )}

              {!isSelf && relationship === 'match' && (
                <TouchableOpacity style={styles.followButton}>
                  <Text style={styles.buttonText}>
                    Chat
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </ScrollView>

      <BottomNavBar />
    </SafeAreaView>
  );
}
