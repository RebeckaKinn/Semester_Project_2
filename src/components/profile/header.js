import { renderUserIcon, renderUserBanner } from "/information.js";

function renderProfileIcon() {
  return /*HTML*/ `
    <div class="max-h-[96px] h-full aspect-square">
      ${renderUserIcon()}
    </div>
  `;
}
