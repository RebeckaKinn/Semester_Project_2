import "./styles/output.css";
import { renderRoute, startRouter } from "./router.js";
import Header from "./components/header.js";
import { burgerMenuListener } from "./handlers/navListener.js";
import { setupListingFeed } from "./handlers/listingsHandler.js";

function Main() {
  const app = document.querySelector("#app");
  const { content } = renderRoute();

  app.innerHTML = /*HTML*/ `
        ${Header()}
        <main>
          ${content}
        </main>
    `;
  setupListingFeed("#listing-home-display");
}
burgerMenuListener();

startRouter(Main);
