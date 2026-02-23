import { authStorage } from '@/services/authStorage';

const BASE_URL = 'http://localhost:5001';

export const searchUsers = async (query: string) => {
  const token = await authStorage.getToken();
  if (!token) throw new Error('Not authenticated');

  const res = await fetch(
    `${BASE_URL}/search?q=${encodeURIComponent(query)}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Search failed');
  }

  return data; // array of users
};
