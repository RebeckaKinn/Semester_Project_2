import { secondaryButton } from "../components/buttons.js";
import { renderSearchBar } from "../components/filter/search.js";
import { FilterHeader } from "../components/filter/filter.js";

export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div class="flex gap-(--space6-32) max-[766px]:flex-col">
        ${renderSearchBar()}
        ${FilterHeader()}
      </div>
      
      <section>
        <h2>Listings</h2>
        <div class="self-center listing-container" id="listing-home-display"></div>
        <div class="self-center">${secondaryButton("Load More Listings", "", "load-more-button")}</div>
      </section>
    </section>
  `;
}
