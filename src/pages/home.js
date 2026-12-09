import { createListingList } from "../components/listing/listingList.js";
import { secondaryButton } from "../components/buttons.js";
import { LoadingCard } from "../components/loading.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";
import { getAllListings } from "../api/listings.js";

export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div>testing</div>
      <section>
        <h2>Listings</h2>
        <div class="self-center" id="listing-home-display"></div>
        <div class="self-center">${secondaryButton("Load More Listings", "", "load-more-button")}</div>
      </section>
    </section>
  `;
}

// function displayListings() {
//   console.log();
//   return /*HTML*/ `
//   <div>${createListingList()}</div>
//   `;
// }
