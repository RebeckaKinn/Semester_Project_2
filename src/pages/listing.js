import { renderBackButtonLink } from "../components/buttons.js";
import { getListingById } from "../api/listings.js";

export default async function ListingPage(match) {
  const id = match[1];
  const { data: listing } = await getListingById(id);
  return /*HTML*/ `
    <section>
        ${renderBackButtonLink("Back", "/#")}
          <section class="bg-(--color-white)">
            <h1>${listing.title}</h1>
            <p>${listing.description}</p>
          </section>
          <section class="bg-(--color-white)">
          
          </section>
          <section class="bg-(--color-white)">
          
          </section>
        
    </section>
    
    `;
}
