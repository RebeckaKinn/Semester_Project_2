import { renderInputField } from "../forms/fields.js";
import { altButton } from "../buttons.js";

export function renderBiddingForm() {
  return /*HTML*/ `
    <div class="flex gap-(--space1-4)">
        ${renderInputField("", "add-bid-input", "add-bid-input", "number", "Enter credits amount")}
        ${altButton("Bid", "", "enter-bid-button")}
    </div>
    `;
}
