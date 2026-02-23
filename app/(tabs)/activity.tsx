import { getMyActivities } from '@/services/activityApi';
import { acceptFollow, declineFollow } from '@/services/relationshipApi';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomNavBar from '../../components/BottomNavBar';

/* ---------------------------------------------
   TYPES
--------------------------------------------- */
type ActivityItem = {
  id: number;
  actor_id: number;
  name: string;
  type: string;
  created_at: string;
};

export default function ActivityScreen() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  /* ================= LOAD ACTIVITY ================= */
  const loadActivity = async () => {
    try {
      const data = await getMyActivities();
      setActivities(data);
    } catch (err) {
      console.error('Activity fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadActivity();
  }, []);

  /* ================= RENDER TEXT ================= */
  const renderMessage = (item: ActivityItem) => {
    switch (item.type) {
      case 'follow_request':
        return (
          <>
            <Text style={styles.username}>{item.name} </Text>
            requested to follow you
          </>
        );

      case 'follow_accepted':
        return (
          <>
            <Text style={styles.username}>{item.name} </Text>
            accepted your follow request
          </>
        );

      case 'follow_accepted_by_you':
        return (
          <>
            You accepted the request of{' '}
            <Text style={styles.username}>{item.name}</Text>
          </>
        );

      case 'follow_sent':
        return (
          <>
            Follow request sent to{' '}
            <Text style={styles.username}>{item.name}</Text>
          </>
        );

      case 'match':
        return (
          <>
            You matched with{' '}
            <Text style={styles.username}>{item.name}</Text>
          </>
        );

      default:
        return (
          <>
            <Text style={styles.username}>{item.name} </Text>
            performed an action
          </>
        );
    }
  };

  /* ================= UI ================= */
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <Text style={styles.title}>Activity</Text>
        </View>

        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#3B82F6" />
          </View>
        )}

        {!loading && activities.length === 0 && (
          <View style={styles.center}>
            <Text style={styles.emptyText}>No activity yet</Text>
          </View>
        )}

        {!loading && activities.length > 0 && (
          <FlatList
            data={activities}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.notification}>
                <Text style={styles.notificationText}>
                  {renderMessage(item)}
                </Text>

                {/* RECEIVER VIEW */}
                {item.type === "follow_request" && (
                  <View style={styles.actionRow}>
                    <TouchableOpacity
                      style={styles.acceptBtn}
                      onPress={async () => {
                        await acceptFollow(item.actor_id);
                        await loadActivity();   // ✅ refresh properly
                      }}
                    >
                      <Text style={{ color: "white" }}>Accept</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.declineBtn}
                      onPress={async () => {
                        await declineFollow(item.actor_id);
                        await loadActivity();   // ✅ refresh properly
                      }}
                    >
                      <Text style={{ color: "black" }}>Decline</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* SENDER VIEW */}
                {item.type === "follow_sent" && (
                  <View style={styles.requestedBox}>
                    <Text style={{ color: "#aaa" }}>Requested</Text>
                  </View>
                )}
              </View>
            )}
          />
        )}
      </View>

      <BottomNavBar />
    </SafeAreaView>
  );
}

/* ---------------------------------------------
   STYLES
--------------------------------------------- */
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: 'black' },
  container: { flex: 1, backgroundColor: 'black' },
  topBar: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomColor: '#222',
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  title: {
    color: '#3B82F6',
    fontSize: 22,
    fontWeight: '700',
  },
  listContainer: { paddingBottom: 90 },
  notification: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomColor: '#222',
    borderBottomWidth: 1,
  },
  notificationText: {
    color: 'white',
    fontSize: 15,
    lineHeight: 22,
  },
  username: {
    fontWeight: '700',
    color: '#3B82F6',
  },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: '#777', fontSize: 15 },

  actionRow: { flexDirection: "row", marginTop: 8, gap: 10 },
  acceptBtn: {
    backgroundColor: "#3B82F6",
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 6,
  },
  declineBtn: {
    backgroundColor: "white",
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 6,
  },
  requestedBox: {
    marginTop: 8,
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 6,
    backgroundColor: "#222",
    alignSelf: "flex-start"
  },
});
