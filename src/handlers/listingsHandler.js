import { createListingList } from "../components/listing/listingList.js";
import { LoadingCard } from "../components/loading.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import { getListings } from "../api/listings.js";
import {
  getListingFilters,
  updateListingFilterQuery,
} from "./searchHandler.js";

export function setupListingFeed() {
  const CARD_PER_PAGE = 6;
  const container = document.querySelector("#listing-home-display");
  if (!container) return;
  setupListings(container, CARD_PER_PAGE);
}
export function setupListings(container, cardPerPage) {
  let page = 1;
  const loadButton = document.querySelector("#load-more-button");
  const filters = getListingFilters();
  const searchInput = document.querySelector("#search-input");
  const tagInput = document.querySelector("#filter-input");
  const activeCheckbox = document.querySelector("#filter-active-listings");

  if (searchInput) searchInput.value = filters.query;
  if (tagInput) tagInput.value = filters.tag;
  if (activeCheckbox) activeCheckbox.checked = filters.activeOnly;

  async function loadListings() {
    if (loadButton) loadButton.disabled = false;
    container.innerHTML = Array.from({ length: cardPerPage }, () =>
      LoadingCard(),
    ).join("");
    try {
      const listings = await getListings({
        ...filters,
        page,
        limit: cardPerPage,
      });
      const listingData = listings.data ?? [];
      if (listingData.length === 0) {
        if (searchInput || tagInput || activeCheckbox)
          displayNoSearchResults(loadButton, container);
        else displayError(loadButton, container);

        return;
      }
      renderListings(container, listingData);
    } catch (error) {
      displayError(loadButton, container, error);
    }
  }

  async function loadMore() {
    page += 1;
    loadButton.disabled = true;
    loadButton.textContent = "Loading...";
    try {
      const listings = await getListings({
        ...filters,
        page,
        limit: cardPerPage,
      });
      const listingData = listings.data ?? [];

      if (listingData.length > 0) {
        renderListings(container, listingData, true);
      } else loadButton.hidden = true;
      loadButton.disabled = listingData.length === 0;
      loadButton.textContent = "Load More Listings";
    } catch (error) {
      loadButton.hidden = true;
    }
  }

  function applyFilters() {
    filters.query = searchInput?.value.trim() || "";
    filters.tag = tagInput?.value.trim() || "";
    filters.activeOnly = activeCheckbox?.checked || false;
    page = 1;
    updateListingFilterQuery(filters);
    loadListings();
  }

  searchInput?.addEventListener("change", applyFilters);
  tagInput?.addEventListener("change", applyFilters);
  activeCheckbox?.addEventListener("change", applyFilters);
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

function displayError(loadButton, container, error = "") {
  loadButton.hidden = true;
  container.innerHTML = feedbackMessageBox(
    "Something went wrong!",
    "No listings to show",
    "error",
  );
  console.error("Something went wrong when fetching listings.", error);
}

function displayNoSearchResults(loadButton, container) {
  loadButton.hidden = true;
  container.innerHTML = feedbackMessageBox(
    "No search results",
    "There was no listings that matched your search.",
    "",
  );
}
