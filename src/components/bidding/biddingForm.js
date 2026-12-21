import { renderInputField } from "../forms/fields.js";
import { altButton, renderButton } from "../buttons.js";
import { confirmationPopUp } from "../../components/confirmationPopUp.js";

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
    <div class="flex flex-col gap-(--space2-8) max-w-[500px] min-[600px]:max-w-[357px]">
        ${renderInputField("", `add-bid-input-${listingId}`, "add-bid-input", "number", "Enter credits amount")}
        ${renderButton("Place Bid", "", "max-w-full", "enter-bid-button")}
    </div>
    `;
}

export function DisplayBidMessage() {
  return confirmationPopUp(
    "Bid added",
    "You successfully placed a bid on this listing. View all your bids on your profile.",
    "",
  );
}
