import { StyleSheet } from 'react-native';

export const HomeStyles = StyleSheet.create({
    safeArea: {
  flex: 1,
  backgroundColor: 'black', // matches your theme
},

  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  feed: {
    paddingBottom: 80,
  },
  post: {
    marginBottom: 25,
    borderBottomWidth: 0.5,
    borderBottomColor: '#333',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  profilePic: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  username: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  postImage: {
    width: '100%',
    height: 400,
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  topSpace: {
  height: 60, // adjust (e.g., 80 for more space)
  backgroundColor: 'black',
},


usernameContainer: {
  flex: 1,
  marginLeft: 8,
},

matchButton: {
  backgroundColor: 'transparent',
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 6,
},

matchButtonText: {
  color: '#0095F6', // Instagram blue
  fontWeight: '700',
  fontSize: 14,
},

  icon: {
    color: 'white',
    fontSize: 22,
    marginRight: 15,
  },
  caption: {
    color: 'white',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
});
