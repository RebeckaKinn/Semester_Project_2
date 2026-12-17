import DefaultImage from "../../assets/default/default_img.jpg";
import { renderLink } from "../../components/buttons.js";
import { formatDate } from "../../utils/formatDate.js";
import { renderBiddingForm } from "../../components/bidding/biddingForm.js";
/*
remove renderBiddingForm if you are not logged in!
*/

export default function ListingCard(listing = {}, auth = false) {
  const { id, title, description, tags, media, created, endsAt, seller, bids } =
    listing;
  const currentBid = findHighestBidder(bids);
  return /*HTML*/ `
    <article data-listing-id="${id}">
      <div class="w-full h-[200px]">${displayItemCardImage(media[0])}</div>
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
        ${auth ? renderBiddingForm(id) : ""}
        ${renderLink("View Details", `#/auctions/listings/${encodeURIComponent(id)}`)}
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

export function generateTags(tags = []) {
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

export function findHighestBidder(bids) {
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
