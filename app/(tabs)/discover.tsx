import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { searchUsers } from '@/services/searchApi';
import BottomNavBar from '../../components/BottomNavBar';

const screenWidth = Dimensions.get('window').width;

export default function DiscoverScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  /* ================= SEARCH ================= */
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const timeout = setTimeout(async () => {
      try {
        setLoading(true);
        const data = await searchUsers(query);

        console.log('RAW SEARCH DATA:', data);

        // backend already returns array
        setResults(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Search error:', err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* TOP BAR */}
        <View style={styles.topBar}>
          <Text style={styles.title}>Discover</Text>
        </View>

        {/* SEARCH BAR */}
        <TextInput
          style={styles.searchBar}
          placeholder="Search people"
          placeholderTextColor="gray"
          value={query}
          onChangeText={setQuery}
        />

        {/* SEARCH RESULTS */}
        {query.length > 0 && (
          <>
            {loading && (
              <Text style={styles.helperText}>Searching…</Text>
            )}

            {!loading && results.length === 0 && (
              <Text style={styles.helperText}>
                No users found
              </Text>
            )}

            <FlatList
              data={results}
              keyExtractor={(item) =>
                item.user_id.toString()
              }
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.userRow}
                  onPress={() =>
                    router.push(
                      `/profiledetails/preview/${item.user_id}`
                    )
                  }
                >
                  <Image
                    source={{
                      uri:
                        'https://ui-avatars.com/api/?background=1E90FF&color=fff&name=' +
                        encodeURIComponent(
                          item.first_name || 'User'
                        ),
                    }}
                    style={styles.avatar}
                  />

                  <View>
                    <Text style={styles.userName}>
                      {item.first_name} {item.last_name}
                    </Text>
                    <Text style={styles.userMeta}>
                      @{item.username} •{' '}
                      {item.location || '—'}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          </>
        )}

        {/* DISCOVER GRID */}
        {query.length === 0 && (
          <FlatList
            data={[
              { id: '1', image: 'https://picsum.photos/400/400?1' },
              { id: '2', image: 'https://picsum.photos/400/400?2' },
              { id: '3', image: 'https://picsum.photos/400/400?3' },
            ]}
            keyExtractor={(item) => item.id}
            numColumns={3}
            contentContainerStyle={styles.postsGrid}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item.image }}
                style={styles.postSquare}
              />
            )}
          />
        )}
      </View>

      <BottomNavBar />
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'black',
  },
  container: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: 14,
  },
  topBar: {
    marginBottom: 12,
    alignItems: 'center',
  },
  title: {
    color: '#3498db',
    fontSize: 26,
    fontWeight: '700',
  },
  searchBar: {
    height: 42,
    borderWidth: 2,
    borderColor: '#555',
    borderRadius: 10,
    paddingHorizontal: 12,
    color: 'white',
    marginBottom: 12,
  },
  helperText: {
    color: 'gray',
    textAlign: 'center',
    marginVertical: 10,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    marginRight: 12,
  },
  userName: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  userMeta: {
    color: 'gray',
    fontSize: 13,
  },
  postsGrid: {
    paddingBottom: 90,
  },
  postSquare: {
    width: screenWidth / 3 - 20,
    height: screenWidth / 3 - 20,
    margin: 6,
    borderRadius: 8,
  },
});
