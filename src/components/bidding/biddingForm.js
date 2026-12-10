import { renderInputField } from "../forms/fields.js";
import { altButton, renderButton } from "../buttons.js";

export function renderBiddingForm(listingId = "") {
  return /*HTML*/ `
    <div class="flex gap-(--space1-4)">
        ${renderInputField("", `add-bid-input-${listingId}`, "add-bid-input", "number", "Enter credits amount")}
        ${altButton("Bid", "", "enter-bid-button")}
    </div>
    `;
}

export function renderBiddingFormForSingleListing(listingId = "") {
  return /*HTML*/ `
    <div>
        ${renderInputField("", `add-bid-input-${listingId}`, "add-bid-input", "number", "Enter credits amount")}
        ${renderButton("Place Bid", "", "", "enter-bid-button")}
    </div>
    `;
}
