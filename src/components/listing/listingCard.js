import DefaultImage from "../../assets/default/default_img.jpg";
import { renderLink } from "../../components/buttons.js";
import { formatDate } from "../../utils/formatDate.js";
import { renderBiddingForm } from "../../components/bidding/biddingForm.js";

export default function ListingCard(listing = {}) {
  const { id, title, description, tags, media, created, endsAt, seller, bids } =
    listing;
  const currentBid = findHighestBidder(bids);
  return /*HTML*/ `
    <article data-listing-id="${id}">
      ${displayItemCardImage(media[0])}
      <div class="article-content">
        <h4 class="line-clamp-1">${title}</h4>
        <div>
          <div>
            <small>By</small>
            <a href="" class="font-normal text-(length:--fontsize-caption) leading-(--lineheight-caption)">${seller.name}</a>
          </div>
          <div class="text-(--color-medium-gray)">
            <small>Posted</small>
            <small>${formatDate(created)}</small>
          </div>
        </div>
        <p class="line-clamp-3 min-h-[72px]">${description}</p>
        <div class="line-clamp-1 flex gap-(--radius-small) min-h-[24px]">${generateTags(tags)}</div>
        <div class="flex justify-between">
          <small>Current Bid</small>
          <p class="font-bold">
            ${currentBid ? `${currentBid.amount} credits` : "No bids yet"}</p>
        </div>
        <div class="flex justify-between">
            <small>Deadline</small>
            <small>${formatDate(endsAt)}</small>
          </div>
        ${activityLabel(endsAt)}
        ${renderBiddingForm()}
        ${renderLink("View Details", `#/auctions/listings/${id}`)}
      </div>
    </article>
    `;
}

function displayItemCardImage(media = {}) {
  const { url, alt = "" } = media;
  return /*HTML*/ `
    <div class="w-full h-[200px]">
      <img 
        src=${url || DefaultImage} 
        alt="${alt}"
        onerror="this.onerror=null; this.src='${DefaultImage}'">
    </div>
  `;
}

function generateTags(tags = []) {
  if (tags.length === 0)
    return /*HTML*/ `<small class="text-(--color-medium-gray) italic">No tags added</small>`;
  return tags
    .map(
      (tag) => /*HTML*/ `
    <div class="inline-flex justify-center items-center bg-(--color-light-gray) rounded-(--radius-xl) py-(--space1-4) px-(--space2-8) w-fit">
      <small class="text-(--color-background)">${tag}</small>
    </div>
    `,
    )
    .join("");
}

function findHighestBidder(bids) {
  const highestBid = (bids ?? []).reduce((highest, bid) => {
    if (!highest || bid.amount > highest.amount) return bid;

    const sameAmount = bid.amount === highest.amount;
    const isNewer = new Date(bid.created) > new Date(highest.created);

    return sameAmount && isNewer ? bid : highest;
  }, null);
  return highestBid;
}

function activityLabel(endTime) {
  const variants = {
    active: {
      text: "Active",
      color: "--color-success",
    },
    endingSoon: {
      text: "Ending Soon",
      color: "--color-warning",
    },
    ended: {
      text: "Ended",
      color: "--color-error",
    },
  };

  const timeLeft = new Date(endTime).getTime() - Date.now();
  const twoDaysInMilliseconds = 2 * 24 * 60 * 60 * 1000;

  let activity;

  if (timeLeft <= 0) {
    activity = variants.ended;
  } else if (timeLeft <= twoDaysInMilliseconds) {
    activity = variants.endingSoon;
  } else {
    activity = variants.active;
  }
  return /*HTML*/ `
    <div class="inline-flex justify-center items-center bg-(--color-secondary-background) rounded-(--radius-small) py-(--space1-4) px-(--space2-8) w-fit border border-solid border-(${activity.color}) text-(${activity.color}) ">
      <small>${activity.text}</small>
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
