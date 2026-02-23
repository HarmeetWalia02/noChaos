import { authStorage } from '@/services/authStorage';

const BASE_URL = 'http://localhost:5001';

/* ================= SAVE PROFILE ================= */
export const saveProfileStep = async (payload: any) => {
  const token = await authStorage.getToken();
  if (!token) throw new Error('User not authenticated');

  const res = await fetch(`${BASE_URL}/profile`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to save profile');
  return data;
};

/* ================= GET SELF PROFILE ================= */
export const getProfile = async () => {
  const token = await authStorage.getToken();
  if (!token) throw new Error('User not authenticated');

  const res = await fetch(`${BASE_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  console.log('SELF PROFILE:', data); // 👈 ADD HERE

  if (!res.ok) {
    throw new Error(data.message || 'Failed to fetch profile');
  }

  return data;
};
/* ================= GET PROFILE BY USER ID ================= */
export const getProfileById = async (userId: number) => {
  if (!userId || Number.isNaN(userId)) {
    throw new Error('Invalid user id');
  }

  const token = await authStorage.getToken();
  if (!token) throw new Error('User not authenticated');

  const res = await fetch(`${BASE_URL}/profile/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json();

  if (!res.ok) {
    console.error('getProfileById failed:', data);
    throw new Error(data.message || 'Failed to fetch profile');
  }

  return data;
};