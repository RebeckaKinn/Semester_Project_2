import { generateUrlList } from "../components/listing/newListing.js";
import { checkFutureDate, checkURLFormat } from "../utils/checkFormat.js";
import { createListings } from "../api/listings.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import { getCurrentLogInCredentials } from "../api/auth.js";

export function initNewListingListener() {
  const form = document.querySelector("#newListing-form");
  if (!form) return;

  const urlList = [];
  const feedback = document.querySelector("#newListing_feedback");

  const addUrlBtn = document.querySelector("#add_listing_image_url");
  const urlListContainer = document.querySelector("#url_list");
  const endsAtInput = form.querySelector("#new_datetime");

  endsAtInput.addEventListener("input", () => {
    endsAtInput.setCustomValidity("");
  });

  urlListContainer.addEventListener("click", (event) => {
    const removeButton = event.target.closest("[data-remove-url]");
    if (!removeButton) return;

    urlList.splice(Number(removeButton.dataset.removeUrl), 1);
    generateUrlList(urlList);
  });

  addUrlBtn.addEventListener("click", () => {
    const urlInput = document.querySelector("#new_image_url");
    const value = urlInput.value.trim();
    urlInput.setCustomValidity("");

    if (!checkURLFormat(value)) {
      urlInput.setCustomValidity("Enter a valid HTTP or HTTPS URL.");
    } else if (!urlInput.checkValidity()) {
      urlInput.setCustomValidity(
        "Use an image URL ending in .jpg, .jpeg, .png, .gif, .webp, .avif, or .svg.",
      );
    }

    if (!urlInput.reportValidity()) return;

    urlList.push({
      url: value,
      alt: "",
    });
    urlInput.value = "";
    generateUrlList(urlList);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);
    const tags = String(formData.get("tags") ?? "")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);
    const endsAt = new Date(formData.get("datetime"));

    endsAtInput.setCustomValidity("");
    if (!checkFutureDate(endsAt)) {
      endsAtInput.setCustomValidity("End date and time must be in the future.");
      endsAtInput.reportValidity();
      return;
    }

    if (!formData.get("title")) {
      feedback.innerHTML = feedbackMessageBox(
        "Missing title.",
        "You must include a title for your listing.",
        "error",
      );
      return;
    }

    feedback.textContent = "";
    submitButton.disabled = true;

    const newData = {
      title: formData.get("title"),
      description: formData.get("desc") ?? "",
      tags,
      media: urlList,
      endsAt,
    };

    try {
      await createListings(newData);
      const { userName } = getCurrentLogInCredentials();
      window.location.hash = `#/auction/profiles/${encodeURIComponent(userName)}`;
    } catch (error) {
      feedback.innerHTML = feedbackMessageBox(
        "Something went wrong!",
        error.message,
        "error",
      );
    } finally {
      submitButton.disabled = false;
    }
  });
}
