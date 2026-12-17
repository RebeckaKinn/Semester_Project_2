import DefaultProfileImage from "../../assets/default/profile_default.webp";
import DefaultImage from "../../assets/default/default_img.jpg";
import { renderHyperLinkNav } from "../../components/buttons.js";

export function renderUserCredits(credits = 0) {
  return /*HTML*/ `
    <div class="flex gap-(--space1-4) items-center rounded-(--radius-xl) 
    border-(--color-primary) border-[1px] px-(--space2-8) py-(--space1-4) bg-(--color-primary-light) 
    max-w-min text-(--color-text)">
        <small class="">Credits:</small>
        <span class="font-bold">${credits.toLocaleString("nb-NO")}</span>
    </div>
    `;
}

export function renderUserIcon(avatar = {}) {
  const url = avatar.url || DefaultProfileImage;
  const alt = avatar.alt || "";

  return /*HTML*/ `
    <img class="min-w-[32px] min-h-[32px] rounded-(--radius-full) shadow-(--shadow-card)" src="${url}" alt="${alt}">
  `;
}

export function renderUserBanner(banner = {}) {
  const url = banner.url || DefaultImage;
  const alt = banner.alt || "";

  return /*HTML*/ `
    <img class="" src="${url}" alt="${alt}">
  `;
}
