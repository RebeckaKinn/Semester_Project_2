import DefaultImage from "../../assets/default/default_img.jpg";
import { renderButton } from "../../components/buttons.js";
import { formatDate } from "../../utils/formatDate.js";

export default function ListingCard(listing = {}) {
  const {
    id,
    title,
    description,
    tags,
    media,
    created,
    endsAt,
    _count,
    seller,
    bids,
  } = listing;
  console.log(media);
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
