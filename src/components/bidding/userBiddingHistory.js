import { formatDate } from "../../utils/formatDate.js";
import { renderLink } from "../../components/buttons.js";

export function DisplayUserBiddingHistory(container, bids = []) {
  container.innerHTML = bids.map((item) => renderSingleBidding(item)).join("");
}

function renderSingleBidding(bid) {
  const {
    id,
    amount,
    created,
    listing: { id: listingId, title: listingTitle },
  } = bid;
  return /*HTML*/ `
    <div id="${id}">
        <p>${formatDate(created)}</p>
        <p class="font-bold">${amount} credits</p>
        <p>${listingTitle}</p>
        ${renderLink("View Listing", `#/auctions/listings/${encodeURIComponent(listingId)}`)}
    </div>
    `;
}
