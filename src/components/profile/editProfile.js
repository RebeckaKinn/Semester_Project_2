import { outlineButton } from "../../components/buttons.js";
import {
  renderInputField,
  renderTextArea,
} from "../../components/forms/fields.js";

export function EditProfilePopUp(user = {}) {
  const {
    bio,
    avatar: { url: avatarUrl },
    banner: { url: bannerUrl },
  } = user;
  return /*HTML*/ `
              <form action="/auction/profiles/" method="post" id="edit-profile" autocomplete="off">
                  <h2>Edit Profile</h2>
                  ${renderInputField("Avatar URL", "updatedAvatarUrl", "avatar", "text", "https://example.com/test.jpeg", "", "off", avatarUrl)}
                  ${renderInputField("Banner URL", "updatedBannerUrl", "banner", "text", "https://example.com/test.jpeg", "", "off", bannerUrl)}
                  ${renderTextArea("Bio", "updatedBio", "bio", "Write something about yourself!", "", bio)}
                  <div class="flex gap-(--space5-24) w-full justify-end">
                    ${outlineButton("Cancle", "", "close-modal-btn")}
                    <button type="submit">Save Changes</button>
                  </div>
                 <span id="edit-profile-feedback"></span>
              </form>
    `;
}
