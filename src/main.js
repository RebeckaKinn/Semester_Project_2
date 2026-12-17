import "./styles/output.css";
import { renderRoute, startRouter } from "./router.js";
import Header from "./components/header.js";
import { setupListingFeed } from "./handlers/listingsHandler.js";
import { eventListener } from "./handlers/generalListener.js";
import {
  LoginListener,
  LogoutListener,
  RegisterListener,
} from "./handlers/auth.js";

async function Main() {
  const app = document.querySelector("#app");
  const { content } = await renderRoute();

  app.innerHTML = /*HTML*/ `
        ${Header()}
        <main>
          ${content}
        </main>
    `;
  setupListingFeed();
  LoginListener();
  RegisterListener();
  LogoutListener();
}
eventListener("burger-menu", "main-navigation", "close menu", "Open menu");
eventListener(
  "filter-button",
  "filter",
  "Close Filter",
  "Open Filter",
  "filter-label",
);

startRouter(Main);
