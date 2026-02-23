import { authStorage } from '@/services/authStorage';

const BASE_URL = 'http://localhost:5001';

/* ================= STATUS ================= */
export const getRelationshipStatus = async (targetUserId: number) => {
  const token = await authStorage.getToken();
  if (!token) throw new Error('Not authenticated');

  const res = await fetch(
    `${BASE_URL}/relationship/status/${targetUserId}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed status');

  return data.status as
    | 'none'
    | 'follow'
    | 'requested'
    | 'match';
};

/* ================= FOLLOW ================= */
export const followUser = async (targetUserId: number) => {
  const token = await authStorage.getToken();
  if (!token) throw new Error('Not authenticated');

  const res = await fetch(`${BASE_URL}/relationship/follow`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ targetUserId }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Follow failed');

  return data;
};

/* ================= MATCH REQUEST ================= */
export const requestMatch = async (targetUserId: number) => {
  const token = await authStorage.getToken();
  if (!token) throw new Error('Not authenticated');

  const res = await fetch(`${BASE_URL}/relationship/match`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ targetUserId }),
  });

  const data = await res.json();
  if (!res.ok)
    throw new Error(data.message || 'Match request failed');

  return data;
};
/* ================= ACCEPT FOLLOW ================= */
export const acceptFollow = async (requesterId: number) => {
  const token = await authStorage.getToken();

  const res = await fetch(`${BASE_URL}/relationship/follow/accept`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ requesterId }),
  });

  if (!res.ok) throw new Error("Accept failed");

  return await res.json();
};

/* ================= DECLINE FOLLOW ================= */
export const declineFollow = async (requesterId: number) => {
  const token = await authStorage.getToken();

  const res = await fetch(`${BASE_URL}/relationship/follow/decline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ requesterId }),
  });

  if (!res.ok) throw new Error("Decline failed");

  return await res.json();
};
