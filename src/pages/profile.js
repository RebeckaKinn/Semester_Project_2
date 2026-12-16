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
    <section class="flex flex-col gap-(--space5-24)">
      <div class="h-[180px] overflow-hidden">
        ${renderUserBanner(profile.banner)}
      </div>
      <div class="flex items-center gap-(--space4-16)">
        <div class="h-[96px] w-[96px]">
          ${renderUserIcon(profile.avatar)}
        </div>
        <div>
          <h1>${profile.name}</h1>
          ${renderUserCredits(Number(profile.credits || 0))}
        </div>
      </div>
      ${profile.bio ? `<p>${profile.bio}</p>` : ""}
      <button
        id="logout-button"
        type="button"
        class="bg-[transparent] [border:var(--border-neutral)] text-(--color-dark-gray)">
        Log out
      </button>
    </section>
  `;
}
