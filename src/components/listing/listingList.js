import ListingCard from "./listingCard.js";
import { isAuthenticated } from "../../api/auth.js";

export function createListingList(listing = []) {
  const auth = isAuthenticated();
  return listing.map((item) => ListingCard(item, auth)).join("");
}
