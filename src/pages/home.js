import { secondaryButton } from "../components/buttons.js";
import SearchHeader from "../components/filter/search.js";

export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div class="flex gap-(--space6-32)">
        ${SearchHeader()}
      </div>
      
      <section>
        <h2>Listings</h2>
        <div class="self-center listing-container" id="listing-home-display"></div>
        <div class="self-center">${secondaryButton("Load More Listings", "", "load-more-button")}</div>
      </section>
    </section>
  `;
}
