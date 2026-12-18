import { createUserListingList } from "../components/listing/listingList.js";
import { LoadingCard } from "../components/loading.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import { getAllListingsByProfile } from "../api/profiles.js";

export function setupProfileListings(userName) {
  const container = document.querySelector("#profile-menu-display");
  if (!container) return;
  initProfileListings(container, userName);
}
export function initProfileListings(mainContainer, userName) {
  const container = document.createElement("div");
  container.className = "self-center listing-container";
  mainContainer.replaceChildren(container);

  const CARD_LOADING_MAX = 10;

  async function loadListings() {
    container.innerHTML = Array.from({ length: CARD_LOADING_MAX }, () =>
      LoadingCard(),
    ).join("");
    try {
      const listings = await getAllListingsByProfile(userName);
      const listingData = listings.data ?? [];
      if (listingData.length === 0) {
        noListingsToShow(container);
        return;
      }
      renderListings(container, listingData);
    } catch (error) {
      displayError(container, error);
    }
  }
  loadListings();
}

function renderListings(container, listings = []) {
  if (!container) return;
  const listingMarkup = createUserListingList(listings);
  container.innerHTML = listingMarkup;
}

function displayError(container, error = "") {
  container.innerHTML = feedbackMessageBox(
    "Something went wrong!",
    "Could not load listings.",
    "error",
  );
  console.error("Something went wrong when fetching listings.", error);
}

function noListingsToShow(container) {
  container.innerHTML = feedbackMessageBox(
    "No listings to show yet!",
    "Come back later when there is something to display.",
    "",
  );
}
