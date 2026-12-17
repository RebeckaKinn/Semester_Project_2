import { apiRequest } from "./client.js";

//One function to get all listings (search and filter included)

export async function getListings({
  query = "",
  tag = "",
  activeOnly = false,
  page = 1,
  limit = 10,
} = {}) {
  const params = new URLSearchParams({
    _seller: "true",
    _bids: "true",
    limit: String(limit),
    page: String(page),
    sort: "created",
    sortOrder: "desc",
  });

  const searchQuery = query.trim();
  const selectedTag = tag.trim();

  if (searchQuery) {
    params.set("q", searchQuery);
  }

  if (selectedTag) {
    params.set("_tag", selectedTag);
  }

  if (activeOnly) {
    params.set("_active", "true");
  }

  const endpoint = searchQuery
    ? "/auction/listings/search"
    : "/auction/listings";

  return apiRequest(`${endpoint}?${params}`);
}

export async function getListingById(id) {
  const params = new URLSearchParams({
    _seller: "true",
    _bids: "true",
  });
  return await apiRequest(`/auction/listings/${id}?${params}`);
}

export async function createListings(listingData) {
  return await apiRequest("/auction/listings", {
    method: "POST",
    body: JSON.stringify(listingData),
  });
}

export async function updateListings(id, listingData) {
  return await apiRequest(`/auction/listings/${id}`, {
    method: "PUT",
    body: JSON.stringify(listingData),
  });
}

export async function deleteListings(id) {
  return await apiRequest(`/auction/listings/${id}`, {
    method: "DELETE",
  });
}

export async function bidOnListings(id, amount) {
  return await apiRequest(`/auction/listings/${id}/bids`, {
    method: "POST",
    body: JSON.stringify(amount),
  });
}
