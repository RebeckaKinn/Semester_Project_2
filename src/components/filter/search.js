import { renderInputField, checkboxSlider } from "../forms/fields.js";

export default function SearchHeader() {
  return /*HTML*/ `
    ${renderInputField("Search listings", "search-input", "search", "text", "Search by title or description")}
    ${renderInputField("Filter by tags", "filter-input", "filter", "text", "Separate with comma")}
    ${checkboxSlider()}
    `;
}
