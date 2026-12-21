import { createUserListingList } from "../components/listing/listingList.js";
import { LoadingCard } from "../components/loading.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import {
  getAllListingsByProfile,
  getAllBidsByProfile,
  getAllWinsByProfile,
} from "../api/profiles.js";
import { getCurrentLogInCredentials } from "../api/auth.js";
import { DisplayUserBiddingHistory } from "../components/bidding/userBiddingHistory.js";
import { DisplayUserWinHistory } from "../components/profile/userWins.js";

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

  async function loadListings() {
    container.innerHTML = Array.from({ length: CARD_LOADING_MAX }, () =>
      LoadingCard(),
    ).join("");
    try {
      const listings = await getAllListingsByProfile(name);
      const listingData = listings.data ?? [];
      if (listingData.length === 0) {
        noDataMessage(
          container,
          "No listings to show yet!",
          "Come back later when there is something to display.",
          "",
        );
        return;
      }
      renderListings(container, listingData);
    } catch (error) {
      noDataMessage(container, "Something went wrong!", error, "error");
    }
  }
  /*FOR TESTING. PUT BACK AFTER*/
  // const { userName } = getCurrentLogInCredentials();
  // const auth = userName === name ? true : false;
  if (true) {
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
  }

  loadListings();
}

function renderListings(container, listings = []) {
  if (!container) return;
  const listingMarkup = createUserListingList(listings);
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
