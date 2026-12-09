import DefaultImage from "../../assets/default/default_img.jpg";
import { renderButton } from "../../components/buttons.js";
import { formatDate } from "../../utils/formatDate.js";

export default function ListingCard(listing = {}) {
  const { id, title, description, tags, media, created, endsAt, seller, bids } =
    listing;
  const currentBid = findHighestBidder(bids);
  return /*HTML*/ `
    <article data-listing-id="${id}">
      ${displayItemCardImage(media[0])}
      <h4>${title}</h4>
      <div>
        <div>
          <small>By</small>
          <a href="">${seller.name}</a>
        </div>
        <div class="text-(--color-medium-gray)">
          <small>Posted</small>
          <small>${formatDate(created)}</small>
        </div>
      </div>
      <p>${description}</p>
      <div class="flex gap-(--radius-small) flex-wrap">${generateTags(tags)}</div>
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
    </article>
    `;
}

function displayItemCardImage(media = {}) {
  const { url, alt = "" } = media;
  return /*HTML*/ `
    <div class="w-full max-h-[200px]">
      <img 
        src=${url || DefaultImage} 
        alt="${alt}"
        onerror="this.onerror=null; this.src='${DefaultImage}'">
    </div>
  `;
}

function generateTags(tags = []) {
  return tags
    .map(
      (tag) => /*HTML*/ `
    <div class="inline-flex justify-center items-center  bg-(--color-light-gray) rounded-(--radius-xl) py-(--space1-4) px-(--space2-8) w-fit">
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
      className: "",
    },
    endingSoon: {
      text: "Ending Soon",
      className: "",
    },
    ended: {
      text: "Ended",
      className: "",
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
    <div class=" ${activity.className}">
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
