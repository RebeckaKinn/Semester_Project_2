import {
  renderInputField,
  renderTextArea,
} from "../components/forms/fields.js";
import {
  outlineButton,
  altButton,
  destructiveButton,
} from "../components/buttons.js";
import { renderImageURLInput } from "../components/listing/newListing.js";

import { openModal } from "../components/modal.js";

export function EditListing(listing) {
  const { id, title, description, tags, media, endsAt } = listing;
  return /*HTML*/ `
        <form method="post" id="editListing-form" data-listing-id="${id}" autocomplete="off" class="mb-2">
            <h2>Edit Listing</h2>
              ${renderInputField("Title", "new_title", "title", "text", "", "required", "off", title)}
              ${renderTextArea("Description", "new_desc", "desc", "", "", description)}
              ${renderInputField("Tags", "new_tags", "tags", "text", "e.g. clothes, electronics ...", "tags", "off", tags.join(","))}
              
              <div class="flex gap-(--space2-8) w-full items-end">
                ${renderImageURLInput("Image URL", "new_image_url", "image_url", "https://example.com/test.jpeg")}
                ${altButton("Add", "", "add_listing_image_url", "min-h-[48px]")}
              </div> 
              ${renderInputField("End date and time", "new_datetime", "datetime", "datetime-local", "", "required", "off", endsAt)}
              
              <small class="text-(--color-error) place-self-start">* required</small>
              <button type="submit" class="max-w-full w-full">Save changes</button>
               ${outlineButton("Cancle", `if (window.history.length > 1) { window.history.back(); return false; }`, "", "max-w-full w-full")}
               ${destructiveButton("Delete Listing", "", `delete-${id}`)}
              <span id="editListing-feedback"></span>
        </form>
      `;
}

export function initEditListing(id) {}
