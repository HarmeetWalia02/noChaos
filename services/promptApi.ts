import { authStorage } from "./authStorage";

const BASE_URL = "http://localhost:5001";

export const savePrompt = async (payload: {
  category: string;
  question: string;
  answer: string;
  is_visible: boolean;
}) => {
  const token = await authStorage.getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${BASE_URL}/profile/prompts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Save failed");

  return data;
};

export const getMyPrompts = async () => {
  const token = await authStorage.getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(`${BASE_URL}/profile/prompts`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Fetch failed");

  return data;
};

export const getPromptsByUserId = async (userId: number) => {
  if (!userId) throw new Error("Invalid user id");

  const token = await authStorage.getToken();
  if (!token) throw new Error("Not authenticated");

  const res = await fetch(
    `${BASE_URL}/profile/prompts/user/${userId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Fetch failed");

  return data;
};
