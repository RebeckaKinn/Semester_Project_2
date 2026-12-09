import { secondaryButton } from "../components/buttons.js";

export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div>testing</div>
      
      <section>
        <h2>Listings</h2>
        <div class="self-center listing-container" id="listing-home-display"></div>
        <div class="self-center">${secondaryButton("Load More Listings", "", "load-more-button")}</div>
      </section>
    </section>
  `;
}
