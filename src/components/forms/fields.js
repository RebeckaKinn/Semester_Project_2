export function renderInputField(
  label,
  id,
  name,
  type,
  placeholder,
  action = "",
  autocomplete = "off",
) {
  const labelAction = {
    required: {
      className: "text-(--color-error)",
      text: "*",
    },
    optional: {
      className: "text-(--color-success) text-(length:--fontsize-caption)",
      text: "optional",
    },
  }[action];

  return /*HTML*/ `
    <div class="w-full flex flex-col gap-(5px)">
      <label for="${id}">${label} ${labelAction ? `<span class="${labelAction.className}">${labelAction.text}</span>` : ""}</label>
      <input
        type="${type}"
        id="${id}"
        name="${name}"
        autocomplete="${autocomplete}"
        placeholder="${placeholder}"
      />
    </div>
  `;
}

export function checkboxSlider() {
  return /*HTML*/ `
    <div class="flex gap-(--space4-16) items-center w-max">
      <label class="slider" for="filter-active-listings">
        <input type="checkbox" id="filter-active-listings" />
        <div class="circle"></div>
      </label>
      <small class="text-(--color-medium-gray)">Show active listings only</small>
    </div>
  `;
}
