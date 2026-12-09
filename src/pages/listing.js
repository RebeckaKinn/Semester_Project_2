import { renderBackButtonLink } from "../components/buttons.js";
import { getListingById } from "../api/listings.js";

export default async function ListingPage(match) {
  const id = match[1];
  const { data: listing } = await getListingById(id);
  return /*HTML*/ `
    <section>
        ${renderBackButtonLink("Back", "/#")}
        <h1>${listing.title}</h1>
      <p>${listing.description}</p>
    </section>
    
    `;
}
