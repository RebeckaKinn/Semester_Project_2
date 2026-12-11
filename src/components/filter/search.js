import { renderInputField, checkboxSlider } from "../forms/fields.js";
import FilterIcon from "/icons/Filter.svg";

export default function SearchHeader() {
  return /*HTML*/ `
  ${renderFilterButton()}
     <div
        id="filter"   
        aria-label="Filter input">${renderFilterBar()}</div>
    ${checkboxSlider()}
    `;
}

export function renderSearchBar() {
  return renderInputField(
    "Search listings",
    "search-input",
    "search",
    "text",
    "Search by title or description",
  );
}

function renderFilterBar() {
  return renderInputField(
    "Filter by tags",
    "filter-input",
    "filter",
    "text",
    "Separate with comma",
  );
}

function renderFilterButton() {
  return /*HTML*/ `
    <button 
      id="filter-button"
      class="filter-button"
      type="button"
      aria-label="Open Filter"
      aria-controls="filter"
      aria-expanded="false">
      <img src="${FilterIcon}" alt="" class="max-w-(--space6-32) max-h-(--space6-32)">
      <small id="filter-label" class="text-(--color-primary) ">Open Filter</small>
    </button>
  `;
}
