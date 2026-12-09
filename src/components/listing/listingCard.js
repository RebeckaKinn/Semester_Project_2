import DefaultImage from "../../assets/default/default_img.jpg";
import { renderButton } from "../../components/buttons.js";

export default function ListingCard(listing = {}) {
  return /*HTML*/ `
    <article data-listing-id="${listing.id}">card</article>
    `;
}
