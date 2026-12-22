import { renderBackButtonLink } from "../components/buttons.js";
import { getListingById } from "../api/listings.js";
import { formatDate } from "../utils/formatDate.js";
import { renderBiddingFormForSingleListing } from "../components/bidding/biddingForm.js";
import {
  displayItemCardImage,
  generateTags,
  findHighestBidder,
} from "../components/listing/listingCard.js";
import { isAuthenticated } from "../api/auth.js";
import { checkIfOwner } from "../handlers/auth.js";

export default async function ListingPage(match) {
  const id = match[1];
  const { data: listing } = await getListingById(id);
  console.log(listing);
  const {
    title,
    description,
    tags,
    media,
    created,
    endsAt,
    seller,
    bids,
    _count,
  } = listing;

  const highestBid = findHighestBidder(bids);
  return /*HTML*/ `
    <section>
      <div>${renderBackButtonLink("Back", "#/")}</div>
          <section class="bg-(--color-white) w-full 
          grid grid-cols-2
          max-[800px]:grid-cols-1">
            <div class="flex flex-col gap-(--space4-16)">
              <div class="image-display w-full max-h-[400px]">${displayItemCardImage(media[0])}</div>
              <div class="flex gap-(--radius-small) min-h-[24px]">${generateTags(tags)}</div>
            </div>
            <div class="flex flex-col gap-(--space6-32) max-[800px]:gap-(--space5-24)">
              <div>
                <h1>${title}</h1>
                <div class="text-(--color-medium-gray)">
                  <small>Posted</small>
                  <small>${formatDate(created)}</small>
                </div>
                </div>
                <p>${description}</p>
                <div>
                <div>${displayListingInfo(seller.name, _count.bids, highestBid, endsAt)}</div>
              </div>
            </div>
          </section>
          <section class="bg-(--color-white)">
            <h2>Bid History</h2>
            <div class="flex flex-col gap-(--space5-24) max-[800px]:gap-(--space4-16)">${displayBiddingHistory(bids)}</div>
          </section>
          ${
            isAuthenticated() && !checkIfOwner(seller.name)
              ? /*HTML*/ `
            <section class="bg-(--color-white) gap-(--space5-24)">
              <h2>Place Bid</h2>
              <p><small>Amount must be higher than the current highest bid.</small></p>
              ${renderBiddingFormForSingleListing(id)}
            </section>
            `
              : ""
          }
    </section>  
    `;
}

function displayListingInfo(name, bids, credits, deadline) {
  return /*HTML*/ `
    <div class="flex justify-between items-center min-h-[28px]">
      <small class="text-(--color-medium-gray)">Seller</small>
      <a href="#/auction/profiles/${encodeURIComponent(name)}" class="font-normal text-(length:--fontsize-button) leading-(--lineheight-button)">
      ${name}
      </a>
    </div>
    <div class="flex justify-between items-center min-h-[28px]">
      <small class="text-(--color-medium-gray)">Total Bids</small>
      <b class="text-(length:--fontsize-button) leading-(--lineheight-button)">${bids}</b>
    </div>
    <div class="flex justify-between items-center min-h-[28px]">
      <small class="text-(--color-medium-gray)">Highest Bid</small>
      <b class="text-(length:--fontsize-button) leading-(--lineheight-button)">${credits ? `${credits.amount} credits` : "No bids yet"}</b>
    </div>
    <div class="flex justify-between items-center min-h-[28px]">
      <small class="text-(--color-medium-gray)">Ends At</small>
      <b class="text-(length:--fontsize-button) leading-(--lineheight-button)">${formatDate(deadline)}</b>
    </div>
  `;
}

function displayBiddingHistory(bids) {
  if (bids.length === 0) {
    return /*HTML*/ `
      <small class="italic text-(--color-medium-gray)">No bids to show yet.</small>
    `;
  }
  return bids.map((item) => renderSingleBidHistory(item)).join("");
}

function renderSingleBidHistory(bid) {
  const { amount, bidder, created, id } = bid;
  const { name } = bidder;
  return /*HTML*/ `
    <div id="${id}" class="flex items-center justify-between">
      <div class="grid grid-cols-2 gap-(--space4-16) items-center max-[430px]:grid-cols-1 max-[430px]:gap-[0px]">
        <b class="line-clamp-1">${name}</b>
        <small class="text-(--color-medium-gray)">${formatDate(created)}</small>
      </div>
      <b>${amount} credits</b>
    </div>
  `;
}

/*
{
  "data": {
    "id": "string",
    "title": "string",
    "description": "string",
    "tags": ["string"],
    "media": [
      {
        "url": "https://url.com/image.jpg",
        "alt": "string"
      }
    ],
    "created": "2020-01-01T00:00:00.000Z",
    "updated": "2020-01-01T00:00:00.000Z",
    "endsAt": "2020-01-01T00:00:00.000Z",
    "seller": {
      "name": "string",
      "email": "user@example.com",
      "bio": "string",
      "avatar": {
        "url": "https://url.com/image.jpg",
        "alt": "string"
      },
      "banner": {
        "url": "https://url.com/image.jpg",
        "alt": "string"
      },
      "wins": ["string"]
    },
    "bids": [
      {
        "id": "string",
        "amount": 0,
        "bidder": {
          "name": "string",
          "email": "user@example.com",
          "bio": "string",
          "avatar": {
            "url": "https://url.com/image.jpg",
            "alt": "string"
          },
          "banner": {
            "url": "https://url.com/image.jpg",
            "alt": "string"
          }
        },
        "created": "2020-01-01T00:00:00.000Z"
      }
    ],
    "_count": {
      "bids": 0
    }
  },
  "meta": {}
}
*/
