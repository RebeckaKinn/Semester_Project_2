import { updateProfile } from "../api/profiles.js";
import { updateListings, deleteListings } from "../api/listings.js";
import { closeModal, openModal } from "../components/modal.js";
import {
  feedbackMessageBox,
  confirmationModal,
} from "../components/confirmationPopUp.js";
import { getCurrentLogInCredentials } from "../api/auth.js";
import { generateUrlList } from "../components/listing/newListing.js";
import { checkFutureDate, checkURLFormat } from "../utils/checkFormat.js";

export function editProfileListener() {
  const form = document.querySelector("#edit-profile-form");
  if (!form) return;
  const { userName } = getCurrentLogInCredentials();
  const feedback = document.querySelector("#edit-profile-feedback");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    feedback.textContent = "";
    const profileData = {
      avatar: { url: formData.get("avatar"), alt: "" },
      banner: { url: formData.get("banner"), alt: "" },
      bio: formData.get("bio"),
    };

    try {
      await updateProfile(userName, profileData);
      closeModal();
      window.location.reload();
    } catch (error) {
      feedback.innerHTML = feedbackMessageBox(
        "Could not update your profile.",
        error.message,
        "error",
      );
    }
  });
}

export function editListingListener(listing) {
  const { id, media, tags } = listing;
  const form = document.querySelector("#editListing-form");
  if (!form) return;
  const feedback = document.querySelector("#editListing-feedback");
  const urlList = media;
  generateUrlList(urlList);

  const addUrlBtn = document.querySelector("#add_listing_image_url");
  const urlListContainer = document.querySelector("#url_list");
  const endsAtInput = form.querySelector("#new_datetime");
  const deleteButton = document.getElementById(`delete-${id}`);

  deleteButton.addEventListener("click", () => {
    const confirmationOverlay = openModal(
      confirmationModal(
        "Delete Listing",
        "Are you sure you want to delete this LIsting? This action cannot be changed later.",
      ),
      { stack: true },
    );
    const confirmDeleteButton = confirmationOverlay.querySelector(
      "#confirm-delete-listing",
    );

    confirmDeleteButton.addEventListener("click", async () => {
      confirmDeleteButton.disabled = true;
      try {
        await deleteListings(id);
        closeModal(confirmationOverlay);
        closeModal();
        window.location.reload();
      } catch (error) {
        closeModal(confirmationOverlay);
        feedback.innerHTML = feedbackMessageBox(
          "Could not delete listing.",
          error.message,
          "error",
        );
      }
    });
  });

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
      await updateListings(id, newData);
      closeModal();
      window.location.reload();
    } catch (error) {
      feedback.innerHTML = feedbackMessageBox(
        "Could not update your listing.",
        error.message,
        "error",
      );
    }
  });
}
