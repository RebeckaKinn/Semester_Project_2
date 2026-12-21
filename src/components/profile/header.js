import {
  secondaryButton,
  createButton,
  renderHyperLinkNav,
} from "../buttons.js";

export function renderProfileMenu() {
  const currentPath =
    (window.location.hash.slice(1).split("?")[0] || "/").replace(/\/+$/, "") ||
    "/";
  return /*HTML*/ `
    <div class="flex justify-between gap-(--space4-16) max-[767px]:flex-col-reverse max-[767px]:justify-start max-[767px]:gap-(--space6-32)">
      <div class="flex gap-(--space7-48) max-[767px]:justify-evenly max-[767px]:gap-(--space1-4)">
        ${renderProfileMenuButton("My Listings", "listings", true)}
        ${renderProfileMenuButton("My Bids", "bids")}
        ${renderProfileMenuButton("My Wins", "wins")}
      </div>
      <div class="flex gap-(--space5-24) max-[767px]:justify-between max-[767px]:gap-(--space1-4)">
        ${createButton("Create Listing", "", "create-listing")}
        ${secondaryButton("Log Out", "", "logout-button")}
      </div>
    </div>
  `;
}

function renderProfileMenuButton(label, view, selected = false) {
  return /*HTML*/ `
    <button
      type="button"
      id="${view}"
      data-profile-view="${view}"
      aria-pressed="${selected}"
      class="flex min-w-0 max-w-fit h-[28px] items-center justify-start
          border-0 rounded-none bg-transparent p-0
          text-(--color-text) text-(length:--fontsize-button)
          leading-(--lineheight-button) font-semibold
          shadow-none transition-none hover:shadow-none
          aria-[pressed=true]:text-(--color-primary)">
      ${label}
    </button>
  `;
}
