import { formatDate } from "../../utils/formatDate.js";
import { renderLink } from "../../components/buttons.js";

export function DisplayUserBiddingHistory(container, bids = []) {
  const userBid = bids.map((item) => renderSingleBidding(item)).join("");
  container.innerHTML = /*HTML*/ `
    <table>
        <tr class="text-left">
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
        <td>${formatDate(created)}</td>
        <td class="font-bold">${amount} credits</td>
        <td>${listingTitle}</td>
        <td class="text-right">${renderLink("View Listing", `#/auctions/listings/${encodeURIComponent(listingId)}`)}</td>
    </tr>
    `;
}
