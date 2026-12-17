import { getProfileByName } from "../api/profiles.js";
import {
  renderUserBanner,
  renderUserCredits,
  renderUserIcon,
} from "../components/profile/information.js";

export default async function ProfilePage(match) {
  const userName = decodeURIComponent(match[1]);
  const { data: profile } = await getProfileByName(userName);

  return /*HTML*/ `
    <section>
      <section class="bg-(--color-white)">
        <div class="h-[180px] overflow-hidden">
          ${renderUserBanner(profile.banner)}
        </div>
        <div>
          <div class="flex items-center gap-(--space4-16)">
            <div class="h-[96px] w-[96px]">
              ${renderUserIcon(profile.avatar)}
            </div>
            <div>
              <h2>${profile.name}</h2>
              <small class="text-(--color-medium-gray)">${profile.email}</small>
              ${profile.bio ? `<p>${profile.bio}</p>` : ""}
            </div>
          </div>
          <div>
            <button
              id="edit-profile"
              type="button"
              class="bg-[transparent] [border:var(--border-neutral)] text-(--color-dark-gray)">
              Edit profile
            </button>
            ${renderUserCredits(Number(profile.credits || 0))}
          </div>
        </div>
      </section>

      <section class="bg-(--color-white)">
        <button
          id="logout-button"
          type="button"
          class="bg-[transparent] [border:var(--border-neutral)] text-(--color-dark-gray)">
          Log Out
        </button>
      </section>
      <section class="bg-(--color-white)"></section>
    </section>
  `;
}
