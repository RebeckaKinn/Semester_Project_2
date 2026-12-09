import { createListingList } from "../components/listing/listingList.js";
import { LoadingCard } from "../components/loading.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import { getAllListings } from "../api/listings.js";

export function setupListingFeed(containerSelector) {
  const CARD_PER_PAGE = 6;
  const container = document.querySelector(containerSelector);
  if (!container) return;
  // const query = getSearchQuery(); for search later
  setupListings(containerSelector, CARD_PER_PAGE);
}
export function setupListings(containerSelector, cardPerPage) {
  let page = 1;
  const container = document.querySelector(containerSelector);
  const loadButton = document.querySelector("#load-more-button");

  async function loadListings() {
    container.innerHTML = Array.from({ length: cardPerPage }, () =>
      LoadingCard(),
    ).join("");
    try {
      const listings = await getAllListings(page, cardPerPage);
      const listingData = listings.data ?? [];
      if (listingData.length === 0) {
        container.innerHTML = feedbackMessageBox(
          "Something went wrong!",
          "No listings to show",
          "error",
        );
        return;
      }
      renderListings(container, listingData);
    } catch (error) {
      container.innerHTML = feedbackMessageBox(
        "Something went wrong!",
        "No listings to show",
        "error",
      );
      console.error("Something went wrong when fetching listings.", error);
    }
  }

  async function loadMore() {
    page += 1;
    loadButton.disabled = true;
    loadButton.textContent = "Loading...";
    try {
      const listings = await getAllListings(page, cardPerPage);
      const listingData = listings.data ?? [];

      if (listingData.length > 0) {
        renderListings(container, listingData, true);
      }
      loadButton.disabled = listingData.length === 0;
      loadButton.textContent = "Load More Listings";
    } catch (error) {
      loadButton.disabled = false;
      loadButton.textContent = "Load More Listings";
      console.error("Failed to fetch more listings.", error);
    }
  }

  loadButton?.addEventListener("click", loadMore);
  loadListings();
}

function renderListings(container, listings = [], append = false) {
  if (!container) return;
  const listingMarkup = createListingList(listings);
  container.innerHTML = append
    ? container.innerHTML + listingMarkup
    : listingMarkup;
}
