import { renderInputField } from "../forms/fields.js";

export function renderSearchBar() {
  return renderInputField(
    "Search listings",
    "search-input",
    "search",
    "text",
    "Search by title or description",
  );
}
