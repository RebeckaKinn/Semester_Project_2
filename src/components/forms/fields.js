export function renderInputField(label, id, name, type, placeholder) {
  return /*HTML*/ `
    <div class="w-full flex flex-col gap-(5px)">
      <label for="${id}">${label}</label>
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
