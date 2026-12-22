import {
  renderInputField,
  renderTextArea,
} from "../components/forms/fields.js";
import { outlineButton, altButton } from "../components/buttons.js";
import {
  generateUrlList,
  renderImageURLInput,
} from "../components/listing/newListing.js";

export default function CreateListingPage() {
  return /*HTML*/ `
    <form action="/profile" method="post" id="newListing-form" autocomplete="off" class="mb-2">
        <h2>Create New Listing</h2>
          ${renderInputField("Title", "new_title", "title", "text", "", "required")}
          ${renderTextArea("Description", "new_desc", "desc", "")}
          ${renderInputField("Tags", "new_tags", "tags", "text", "e.g. clothes, electronics ...", "tags")}
          
          <div class="flex gap-(--space2-8) w-full items-end">
            ${renderImageURLInput("Image URL", "new_image_url", "image_url", "https://example.com/test.jpeg")}
            ${altButton("Add", "", "add_listing_image_url", "min-h-[48px]")}
          </div> 
          ${renderInputField("End date and time", "new_datetime", "datetime", "datetime-local", "", "required")}
          
          <small class="text-(--color-error) place-self-start">* required</small>
          <button type="submit" class="max-w-full w-full">Create Listing</button>
           ${outlineButton("Cancle", `if (window.history.length > 1) { window.history.back(); return false; }`, "", "max-w-full w-full")}
          <span id="newListing_feedback"></span>
    </form>
  `;
}
