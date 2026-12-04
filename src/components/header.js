import MediumLogo from "/logo/Logo_M.svg";
import SmallLogo from "/logo/Logo_S.svg";

import { renderNavButton } from "../components/buttons.js";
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
      <li>${renderHyperLinkNavElement("Browse", "#/", "/", currentPath)}</li>
      <li>${renderNavButton("Sign In", "#/login")}</li>
      <li>${renderNavButton("Register", "#/register")}</li> 
    </ul>
  `;
}

function renderHyperLinkNavElement(label, href, path, currentPath) {
  return /*HTML*/ `
      <a href="${href}" 
        aria-current="${path === currentPath ? "page" : "false"}"
        class="text-(--color-text) aria-[current=page]:text-(--color-primary)">
        ${label}
      </a>
  `;
}
