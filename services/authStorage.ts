import { Platform } from 'react-native';

const TOKEN_KEY = 'authToken';

export const authStorage = {
  async saveToken(token: string) {
    // 🌐 Web → localStorage
    if (Platform.OS === 'web') {
      localStorage.setItem(TOKEN_KEY, token);
      return;
    }

    // 📱 Native → SecureStore (loaded only on native)
    const SecureStore = await import('expo-secure-store');
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  },

  async getToken(): Promise<string | null> {
    // 🌐 Web
    if (Platform.OS === 'web') {
      return localStorage.getItem(TOKEN_KEY);
    }

    // 📱 Native
    const SecureStore = await import('expo-secure-store');
    return await SecureStore.getItemAsync(TOKEN_KEY);
  },

  async removeToken() {
    // 🌐 Web
    if (Platform.OS === 'web') {
      localStorage.removeItem(TOKEN_KEY);
      return;
    }

    // 📱 Native
    const SecureStore = await import('expo-secure-store');
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  },
};
