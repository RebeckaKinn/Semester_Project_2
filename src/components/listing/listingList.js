import ListingCard from "./listingCard.js";
import { isAuthenticated } from "../../api/auth.js";
import UserListingCard from "./userListingCard.js";

export function createListingList(listing = []) {
  const auth = isAuthenticated();
  return listing.map((item) => ListingCard(item, auth)).join("");
}

export function createUserListingList(listing = [], auth = false) {
  return listing.map((item) => UserListingCard(item, auth)).join("");
}
