import { createUserListingList } from "../components/listing/listingList.js";
import { LoadingCard } from "../components/loading.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import {
  getAllListingsByProfile,
  getAllBidsByProfile,
  getAllWinsByProfile,
  getProfileByName,
} from "../api/profiles.js";
import { getCurrentLogInCredentials } from "../api/auth.js";
import { DisplayUserBiddingHistory } from "../components/bidding/userBiddingHistory.js";
import { DisplayUserWinHistory } from "../components/profile/userWins.js";

import { EditProfilePopUp } from "../components/profile/editProfile.js";
import { openModal } from "../components/modal.js";
import { editProfileListener } from "./editListener.js";
import { initEditListing } from "../components/listing/editListing.js";

export function setupProfileListings(name) {
  const container = document.querySelector("#profile-menu-display");
  if (!container) return;
  initProfileListings(container, name);
}
export function initProfileListings(mainContainer, name) {
  const container = document.createElement("div");
  container.className = "self-center listing-container";
  mainContainer.replaceChildren(container);

  const CARD_LOADING_MAX = 10;
  let currentListings = [];

  const { userName } = getCurrentLogInCredentials();
  const auth = userName === name ? true : false;
  async function loadListings() {
    container.innerHTML = Array.from({ length: CARD_LOADING_MAX }, () =>
      LoadingCard(),
    ).join("");
    try {
      const listings = await getAllListingsByProfile(name);
      const listingData = listings.data ?? [];
      currentListings = listingData;
      if (listingData.length === 0) {
        noDataMessage(
          container,
          "No listings to show yet!",
          "Come back later when there is something to display.",
          "",
        );
        return;
      }
      renderListings(container, listingData, auth);
    } catch (error) {
      noDataMessage(container, "Something went wrong!", error, "error");
    }
  }

  if (auth) {
    container.addEventListener("click", (event) => {
      const editButton = event.target.closest("[data-edit-listing-id]");
      if (!editButton) return;

      const listing = currentListings.find(
        (item) => item.id === editButton.dataset.editListingId,
      );
      if (listing) initEditListing(listing);
    });

    const listingsBtn = document.querySelector("#listings");
    const bidsBtn = document.querySelector("#bids");
    const winsBtn = document.querySelector("#wins");
    if (!listingsBtn || !bidsBtn || !winsBtn) return;

    const profileButtons = [listingsBtn, bidsBtn, winsBtn];
    const selectProfileButton = (selectedButton) => {
      profileButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button === selectedButton));
      });
    };

    listingsBtn.addEventListener("click", () => {
      selectProfileButton(listingsBtn);
      loadListings();
    });
    bidsBtn.addEventListener("click", () => {
      selectProfileButton(bidsBtn);
      loadUserBids(container, name);
    });
    winsBtn.addEventListener("click", () => {
      selectProfileButton(winsBtn);
      loadUserWins(container, name);
    });

    const editBtn = document.querySelector("#edit-profile");
    editBtn.addEventListener("click", () => {
      initEditUser(name);
    });
  }

  loadListings();
}

function renderListings(container, listings = [], auth = false) {
  if (!container) return;
  const listingMarkup = createUserListingList(listings, auth);
  container.innerHTML = listingMarkup;
}

function noDataMessage(container, title, desc, style) {
  container.innerHTML = feedbackMessageBox(title, desc, style);
}

async function loadUserBids(container, name) {
  try {
    const userBids = await getAllBidsByProfile(name);
    const bidData = userBids.data ?? [];

    if (bidData.length > 0) {
      DisplayUserBiddingHistory(container, bidData);
    } else
      noDataMessage(
        container,
        "No bids to show",
        "You have not placed a bid yet!",
        "",
      );
  } catch (error) {
    noDataMessage(container, "Something went wrong!", error, "error");
  }
}

async function loadUserWins(container, name) {
  try {
    const userWins = await getAllWinsByProfile(name);
    const winData = userWins.data ?? [];
    console.log(winData);
    if (winData.length > 0) {
      DisplayUserWinHistory(container, winData);
    } else
      noDataMessage(
        container,
        "No wins to show",
        "You have not won a bidding yet.",
        "",
      );
  } catch (error) {
    noDataMessage(container, "Something went wrong!", error, "error");
  }
}

async function initEditUser(name) {
  try {
    const user = await getProfileByName(name);
    const userData = user.data ?? [];
    openModal(EditProfilePopUp(userData));
    editProfileListener();
  } catch (error) {
    noDataMessage(container, "Something went wrong!", error, "error");
  }
}
