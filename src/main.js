import "./styles/output.css";
import { renderRoute, startRouter } from "./router.js";
import Header from "./components/header.js";
import { burgerMenuListener } from "./handlers/navListener.js";
import { setupListingFeed } from "./handlers/listingsHandler.js";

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
burgerMenuListener();

startRouter(Main);
