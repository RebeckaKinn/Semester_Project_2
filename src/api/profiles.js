import { apiRequest } from "./client.js";
import { getCurrentLogInCredentials } from "./auth.js";

export async function getLoggedInProfile() {
  const credentials = getCurrentLogInCredentials();
  return await getProfileByName(credentials.userName);
}

export async function getProfileByName(name) {
  return await apiRequest(`/auction/profiles/${encodeURIComponent(name)}`);
}

export async function updateProfile(name, profileData) {
  return await apiRequest(`/auction/profiles/${encodeURIComponent(name)}`, {
    method: "PUT",
    body: JSON.stringify(profileData),
  });
}

export async function getAllListingsByProfile(name) {
  return await apiRequest(
    `/auction/profiles/${encodeURIComponent(name)}/listings`,
  );
}

export async function getAllBidsByProfile(name) {
  const params = new URLSearchParams({
    _listings: "true",
  });
  return await apiRequest(
    `/auction/profiles/${encodeURIComponent(name)}/bids?${params}`,
  );
}

export async function getAllWinsByProfile(name) {
  const params = new URLSearchParams({
    _bids: "true",
  });
  return await apiRequest(
    `/auction/profiles/${encodeURIComponent(name)}/wins?${params}`,
  );
}
