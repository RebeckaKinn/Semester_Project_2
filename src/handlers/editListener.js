import { updateProfile } from "../api/profiles.js";
import { closeModal } from "../components/modal.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import { getCurrentLogInCredentials } from "../api/auth.js";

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
