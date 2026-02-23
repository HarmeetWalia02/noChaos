import { authStorage } from "./authStorage";

const BASE_URL = "http://localhost:5001";

export const getMyActivities = async () => {
  const token = await authStorage.getToken();

  const response = await fetch(`${BASE_URL}/activity`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch activity");
  }

  return await response.json();
};
