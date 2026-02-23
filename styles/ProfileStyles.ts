import { Dimensions, StyleSheet } from 'react-native';
const screenWidth = Dimensions.get('window').width;

export const ProfileStyles = StyleSheet.create({

  container: {
    
    flex: 1,
    backgroundColor: 'black',
    paddingHorizontal: 14,
    paddingTop: 40,
  },
  /* Buttons Row */
buttonRow: {
  flexDirection: 'row',
  marginTop: 8,
  marginBottom: 8,
},

followButton: {
  backgroundColor: '#007bff', // blue
  paddingVertical: 8,
  paddingHorizontal: 20,
  borderRadius: 6,
  marginRight: 10,
},

matchButton: {
  backgroundColor: '#007bff', // blue
  paddingVertical: 8,
  paddingHorizontal: 20,
  borderRadius: 6,
},

buttonText: {
  color: 'white',
  fontWeight: '600',
  fontSize: 14,
  textAlign: 'center',
},

  /* Top bar */
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  username: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },

  /* Profile row */
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePic: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 18,
  },
  infoSection: {
    flex: 1,
  },
  name: {
    color: 'white',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 6,
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  stat: {
    alignItems: 'center',
    marginRight: 18,
  },
  statNumber: {
    color: 'white',
    fontWeight: '700',
    fontSize: 15,
  },
  statLabel: {
    color: 'gray',
    fontSize: 12,
  },

  /* Bio */
  bio: {
    color: 'gray',
    fontSize: 13,
    marginTop: 4,
  },

  /* Divider */
  divider: {
    borderBottomColor: '#333',
    borderBottomWidth: 1,
    marginVertical: 14,
  },

  /* Empty Section */
  emptySection: {
    flex: 1,
  },
});
