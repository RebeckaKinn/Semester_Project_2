import { apiRequest } from "./client.js";
import { getProfileByName } from "./profiles.js";

export async function login(email, password) {
  const result = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  await updateUserStorage(result.data.name, result.data.accessToken);
  return result.data;
}

export async function register(name, email, password) {
  const userData = {
    name,
    email,
    password,
  };

  const result = await apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
  await updateUserStorage(result.data.name, result.data.accessToken);
  return result.data;
}

async function updateUserStorage(userName, accessToken) {
  saveTokenInLocalStorage(accessToken, userName);

  try {
    const user = await getProfileByName(userName);
    saveTokenInLocalStorage(
      accessToken,
      user.data.name,
      user.data.credits,
      user.data.avatar,
    );
  } catch (error) {
    logout();
    throw error;
  }
}

export function logout() {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("userName");
  localStorage.removeItem("credits");
  localStorage.removeItem("avatarUrl");
  localStorage.removeItem("avatarAlt");
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem("accessToken"));
}
function saveTokenInLocalStorage(accessToken, userName, credits = 0, avatar = {}) {
  localStorage.setItem("accessToken", accessToken);
  localStorage.setItem("userName", userName);
  localStorage.setItem("credits", credits);
  localStorage.setItem("avatarUrl", avatar?.url || "");
  localStorage.setItem("avatarAlt", avatar?.alt || "");
}

export function getCurrentLogInCredentials() {
  return {
    accessToken: localStorage.getItem("accessToken"),
    userName: localStorage.getItem("userName"),
    credits: localStorage.getItem("credits"),
    avatar: {
      url: localStorage.getItem("avatarUrl") || "",
      alt: localStorage.getItem("avatarAlt") || "",
    },
  };
}
