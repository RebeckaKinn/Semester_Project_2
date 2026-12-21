import { getProfileByName } from "../api/profiles.js";
import {
  renderUserBanner,
  renderUserCredits,
  renderUserIcon,
} from "../components/profile/information.js";
import { getCurrentLogInCredentials } from "../api/auth.js";

import { renderProfileMenu } from "../components/profile/header.js";
import { secondaryButton } from "../components/buttons.js";

export default async function ProfilePage(match) {
  const name = decodeURIComponent(match[1]);
  const { data: profile } = await getProfileByName(name);
  const { userName } = getCurrentLogInCredentials();
  const auth = userName === name ? true : false;

  return /*HTML*/ `
    <section>
      <div class="rounded-(--radius-large) overflow-hidden">
        <div class="h-[200px]">
          ${renderUserBanner(profile.banner)}
        </div>
        ${profileHeaderInformation(profile, auth)}
      </div>

        <section class="bg-(--color-white)">
          ${renderProfileMenu()}
        </section>

      <section class="bg-(--color-white)" id="profile-menu-display" data-profile-name="${name}"></section>
    </section>
  `;
}
/*
 FOR TESTING - PUT THIS IN AFTERWARDS
 ${
        auth
          ? `
        <section class="bg-(--color-white)">
          ${renderProfileMenu()}
        </section>
        `
          : ""
      }
 
*/

function profileHeaderInformation(profile, auth = false) {
  const { avatar, name, bio, email, credits } = profile;
  return /*HTML*/ `
      <section class="bg-(--color-white)">
          <div class="flex justify-between gap-(--space5-24) max-[767px]:flex-col">
            <div class="flex items-center gap-(--space6-32)">
              <div class="max-h-[96px] max-w-[96px]">
                ${renderUserIcon(avatar)}
              </div>
              <div class="flex flex-col gap-(--space4-16)">
                <div class="flex flex-col gap-(--space1-4)">
                  <h2>${name}</h2>
                  <small class="text-(--color-medium-gray)">${email}</small>
                </div>
                ${bio ? `<p>${bio}</p>` : ""}
              </div>
            </div>
            ${
              auth
                ? /*HTML*/ `
              <div class="flex flex-col justify-between max-[767px]:flex-row">
                ${secondaryButton("Edit Profile", "", "edit-profile")}
                ${renderUserCredits(Number(credits || 0))}
              </div>
              `
                : ""
            }
          </div>
        </section>
  `;
}
