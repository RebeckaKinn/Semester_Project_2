export function renderInputField(
  label,
  id,
  name,
  type,
  placeholder,
  action = "",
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
        autoComplete="on"
        placeholder="${placeholder}"
      />
    </div>
  `;
}
