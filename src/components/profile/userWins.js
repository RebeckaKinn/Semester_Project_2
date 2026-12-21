import { formatDate } from "../../utils/formatDate.js";
import { renderLink } from "../../components/buttons.js";
import { displayItemCardImage } from "../../components/listing/userListingCard.js";
import { findHighestBidder } from "../../components/listing/listingCard.js";

export function DisplayUserWinHistory(container, wins = []) {
  container.innerHTML = wins.map((item) => UserWinListingCard(item)).join("");
}

function UserWinListingCard(listing) {
  const { id, title, description, media, endsAt, bids } = listing;
  const winnerBid = findHighestBidder(bids);

  return /*HTML*/ `
    <article class="max-w-[370px] h-[440px]" data-listing-id="${id}">
      <div class="w-full h-[200px]">${displayItemCardImage(media[0])}</div>
        <div class="article-content">  
            <h4 class="line-clamp-1">${title}</h4>
            <p class="line-clamp-2 min-h-[50px]">${description}</p>
            <div class="flex justify-between">
            <small>Your Bid</small>
            <p class="font-bold">${winnerBid.amount} credits</p>
            </div>
            <div class="flex justify-between"> 
                <small>Ended</small>
                <small>${formatDate(endsAt)}</small>
            </div>
            ${renderLink("Show Preview", `#/auctions/listings/${encodeURIComponent(id)}`)}
        </div>
      </div>
    </article>
    `;
}
