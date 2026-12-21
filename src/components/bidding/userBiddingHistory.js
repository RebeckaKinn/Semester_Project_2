import { formatDate } from "../../utils/formatDate.js";
import { renderLink } from "../../components/buttons.js";

export function DisplayUserBiddingHistory(container, bids = []) {
  const userBid = bids.map((item) => renderSingleBidding(item)).join("");
  container.innerHTML = /*HTML*/ `
    <table>
        <tr class="text-left max-[775px]:hidden">
            <th>Time and Date</th>
            <th>Bid Amount</th>
            <th>Listing Title</th>
            <th></th>
        </tr>
        ${userBid}
    </table>
  `;
}

function renderSingleBidding(bid) {
  const {
    id,
    amount,
    created,
    listing: { id: listingId, title: listingTitle },
  } = bid;
  return /*HTML*/ `
    <tr id="${id}">
        <td>
            <small class="text-(--color-medium-gray) min-[776px]:hidden">Time and Date</small>
            ${formatDate(created)}
        </td>
        <td>
            <small class="text-(--color-medium-gray) min-[776px]:hidden">Bid Amount</small>
            <span class="font-bold">${amount} credits</span>
        </td>
        <td>
            <small class="text-(--color-medium-gray) min-[776px]:hidden">Listing Title</small>
            ${listingTitle}
        </td>
        <td class="text-right">${renderLink("View Listing", `#/auctions/listings/${encodeURIComponent(listingId)}`)}</td>
    </tr>
    `;
}
