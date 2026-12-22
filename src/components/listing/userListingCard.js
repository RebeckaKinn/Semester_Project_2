import DefaultImage from "../../assets/default/default_img.jpg";
import EditIcon from "/icons/Edit.svg";
import { renderLink } from "../../components/buttons.js";
import { formatDate } from "../../utils/formatDate.js";

export default function UserListingCard(listing = {}, auth = false) {
  const { id, title, description, media, created, endsAt, _count } = listing;

  return /*HTML*/ `
    <article class="max-w-[370px] h-[440px]" data-listing-id="${id}">
      <div class="w-full h-[200px]">${displayItemCardImage(media[0])}</div>
      <div class="article-content">
        <span class="flex justify-between gap-(--space1-4)">
          <h4 class="line-clamp-1">${title}</h4>
          ${
            auth
              ? /*HTML*/ `
            <button 
              type="button"
              aria-label="Edit Listing"
                data-edit-listing-id="${id}"
              class="appearance-none border-0 rounded-none bg-transparent p-0 shadow-none min-w-0 shrink-0 w-(--space5-24)">
              <img class="w-(--space5-24) h-(--space5-24)" src="${EditIcon}" alt="">
            </button>
            `
              : ""
          }
        </span>
          <div class="text-(--color-medium-gray)">
            <small>Posted</small>
            <small>${formatDate(created)}</small>
        </div>
        <p class="line-clamp-2 min-h-[50px]">${description}</p>
        <div class="flex justify-between">
          <small>Bids</small>
          <p class="font-bold">${_count.bids}</p>
        </div>
        <div class="flex justify-between">
            <small>Deadline</small>
            <small>${formatDate(endsAt)}</small>
          </div>
        ${renderLink("Show Preview", `#/auctions/listings/${encodeURIComponent(id)}`)}
      </div>
    </article>
    `;
}

export function displayItemCardImage(media = {}) {
  const { url, alt = "" } = media;
  return /*HTML*/ `
      <img 
        src=${url || DefaultImage} 
        alt="${alt}"
        onerror="this.onerror=null; this.src='${DefaultImage}'">
  `;
}
