import { StyleSheet } from 'react-native';

export const ChatStyles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    color: '#1E90FF', // blue text
    fontSize: 22,
    fontWeight: '600',
  },
  searchBar: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  searchInput: {
    color: 'white',
    fontSize: 16,
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#333',
  },
  profilePic: {
    width: 45,
    height: 45,
    borderRadius: 25,
    marginRight: 12,
  },
  username: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});
