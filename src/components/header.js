import MediumLogo from "/logo/Logo_M.svg";
import SmallLogo from "/logo/Logo_S.svg";

import {
  navButton,
  outlineNavButton,
  renderHyperLinkNav,
} from "../components/buttons.js";
import { getCurrentLogInCredentials, isAuthenticated } from "../api/auth.js";

export default function Header() {
  return /*HTML*/ `
    <header class="header"
      id="main-header"
      role="banner"
      aria-label="Main header">
      <div>${renderLogo()}</div>
      <nav
        id="main-navigation"   
        aria-label="Main navigation">${renderNav()}</nav>
    </header>
    `;
}

function renderLogo() {
  return /*HTML*/ `
  <img src="${MediumLogo}" alt="" />
  `;
}

function renderNav() {
  const currentPath =
    (window.location.hash.slice(1).split("?")[0] || "/").replace(/\/+$/, "") ||
    "/";

  return /*HTML*/ `
    <ul class="flex gap-(--space5-24) items-center">
      <li>${renderHyperLinkNav("Browse", "#/", "/", currentPath)}</li>
      <li>${navButton("Sign In", "#/login")}</li>
      <li>${outlineNavButton("Register", "#/register")}</li> 
    </ul>
  `;
}
