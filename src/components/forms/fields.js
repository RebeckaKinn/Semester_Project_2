export function renderInputField(
  label,
  id,
  name,
  type,
  placeholder,
  action = "",
  autocomplete = "off",
  value = "",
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
    tags: {
      className: "text-(--color-medium-gray) text-(length:--fontsize-caption)",
      text: "(comma separated)",
    },
    img: {
      className: "text-(--color-medium-gray) text-(length:--fontsize-caption)",
      text: "(one URL at a time)",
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
        value="${value}"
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

export function renderTextArea(
  label,
  id,
  name,
  placeholder,
  action = "",
  value = "",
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
      <textarea
      class="min-h-[90px]"
        id="${id}"
        name="${name}"
        placeholder="${placeholder}"
      >${value}</textarea>
    </div>
  `;
}
