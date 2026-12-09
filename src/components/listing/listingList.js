import ListingCard from "./listingCard.js";

export function createListingList(listing = []) {
  return listing.map((item) => ListingCard(item)).join("");
}
