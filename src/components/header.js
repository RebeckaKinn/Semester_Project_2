import MediumLogo from "/logo/Logo_M.svg";
import SmallLogo from "/logo/Logo_S.svg";
import BurgerMenuIcon from "/icons/Burger_Menu.svg";

import {
  navLink,
  outlineNavLink,
  renderHyperLinkNav,
} from "../components/buttons.js";
import { getCurrentLogInCredentials, isAuthenticated } from "../api/auth.js";
import { renderUserCredits, renderUserIcon } from "./profile/information.js";

export default function Header() {
  return /*HTML*/ `
    <header class="header"
      id="main-header"
      role="banner"
      aria-label="Main header">
      <div>${renderLogo()}</div>
      ${renderBurgerMenu()}
      <nav
        id="main-navigation"   
        aria-label="Main navigation">${renderNav()}</nav>
    </header>
    `;
}

function renderLogo() {
  return /*HTML*/ `
  <a href="#/">
    <picture>
      <source media="(max-width: 766px)" srcset="${SmallLogo}">
      <img src="${MediumLogo}" alt="Bidly" class="h-auto">
      </picture>
      </a>
  `;
}

function renderBurgerMenu() {
  return /*HTML*/ `
    <button 
      id="burger-menu"
      class="burger-button"
      type="button"
      aria-label="Open menu"
      aria-controls="main-navigation"
      aria-expanded="false">
      <img src="${BurgerMenuIcon}" alt="" class="max-w-(--space6-32) max-h-(--space6-32)">
    </button>
  `;
}

function renderNav() {
  const currentPath =
    (window.location.hash.slice(1).split("?")[0] || "/").replace(/\/+$/, "") ||
    "/";

  const authNav = isAuthenticated()
    ? renderUserNavElements(currentPath)
    : renderDefaultNavElements();

  return /*HTML*/ `
    <ul class="flex gap-(--space5-24) items-center 
      max-[767px]:flex-col max-[767px]:max-w-[400px] max-[767px]:min-w-[150px] 
      max-[767px]:w-full max-[767px]:items-start 
      max-[767px]:px-(--space4-16) max-[767px]:py-(--space5-24)">
      <li class="max-[767px]:w-full">${renderHyperLinkNav("Browse", "#/", "/", currentPath)}</li>
     
      ${authNav}
    </ul>
  `;
}
function renderDefaultNavElements() {
  return /*HTML*/ `
    <li class="max-[767px]:w-full">${navLink("Sign In", "#/login")}</li>
    <li class="max-[767px]:w-full">${outlineNavLink("Register", "#/register")}</li> 
  `;
}
function renderUserNavElements(currentPath) {
  const { avatar, credits, userName } = getCurrentLogInCredentials();
  return /*HTML*/ `
    <li class="max-[767px]:w-full">${renderHyperLinkNav("Create Listing", "#/createListing", "/createListing", currentPath)}</li>
    <li>
      <a href="#/auction/profiles/${encodeURIComponent(userName)}" class="flex gap-(--space5-24)">
      ${renderUserCredits(Number(credits || 0))}
      ${renderUserHeaderIcon(avatar)}
      </a>
      
    </li>
    `;
}

function renderUserHeaderIcon(avatar) {
  return /*HTML*/ `
    <div class="h-[32px] aspect-square">
      ${renderUserIcon(avatar)}
    </div>
  `;
}
