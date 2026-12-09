/*
An example query filtering for active listings with the my_tag tag.

GET
/auction/listings?_tag=my_tag&_active=true
*/
import { apiRequest } from "./client.js";

export async function getAllListings(page = 1, limit = 10) {
  const params = new URLSearchParams({
    _seller: "true",
    _bids: "true",
    limit: String(limit),
    page: String(page),
    sort: "created",
    sortOrder: "desc",
  });
  return await apiRequest(`/auction/listings?${params}`);
}

export async function getAllActiveListings(page = 1, limit = 10) {
  const params = new URLSearchParams({
    _active: "true",
    _bids: "true",
    limit: String(limit),
    page: String(page),
  });
  return await apiRequest(`/auction/listings?${params}`);
}

export async function getListinsgById(id) {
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

export async function searcListings(query, page = 1, limit = 10) {
  const params = new URLSearchParams({
    q: query,
    _seller: "false",
    _bids: "true",
    limit: String(limit),
    page: String(page),
  });

  return await apiRequest(`/auction/listings/search?${params}`);
}
