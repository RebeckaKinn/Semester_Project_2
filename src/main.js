import "./styles/output.css";
import { renderRoute, startRouter } from "./router.js";
import Header from "./components/header.js";
import { setupListingFeed } from "./handlers/listingsHandler.js";
//maybe remove the burger and filter listener with the reusable one
import { burgerMenuListener } from "./handlers/navListener.js";
import { filterListener } from "./handlers/feedHandler.js";
import { eventListener } from "./handlers/generalListener.js";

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
}
eventListener("burger-menu", "main-navigation", "close menu", "Open menu");
eventListener("filter-button", "filter", "Close Filter", "Open Filter");

startRouter(Main);
