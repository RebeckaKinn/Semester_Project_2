import { renderInputField, checkboxSlider } from "../forms/fields.js";
import FilterIcon from "/icons/Filter.svg";

export function FilterHeader() {
  return /*HTML*/ `
    <div
        id="filter"   
        aria-label="Filter input"
        class="w-full max-[766px]:order-last"
        >
        ${renderFilterBar()}
    </div>
    <div class="flex w-full justify-between">
        ${renderFilterButton()}
        ${checkboxSlider()}
    </div>
    `;
}
export function renderFilterBar() {
  return renderInputField(
    "Filter by tag",
    "filter-input",
    "filter",
    "text",
    "Enter tag e.g. 'antique'",
  );
}

export function renderFilterButton() {
  return /*HTML*/ `
    <button 
      id="filter-button"
      class="filter-button gap-(--space2-8)"
      type="button"
      aria-label="Open Filter"
      aria-controls="filter"
      aria-expanded="false">
      <img src="${FilterIcon}" alt="" class="max-w-(--space6-32) max-h-(--space6-32)">
      <small id="filter-label" class="text-(--color-primary) ">Open Filter</small>
    </button>
  `;
}
