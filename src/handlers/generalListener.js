export function eventListener(
  elementId,
  actionId,
  closeText,
  openText,
  labelText = null,
) {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const element = document.querySelector(`#${elementId}`);
    const action = document.querySelector(`#${actionId}`);
    const label = labelText ? document.querySelector(`#${labelText}`) : null;
    if (!element || !action) return;

    if (event.target.closest(`#${elementId}`)) {
      const open = element.getAttribute("aria-expanded") !== "true";
      element.setAttribute("aria-expanded", String(open));
      action.dataset.open = String(open);
      element.setAttribute("aria-label", open ? closeText : openText);
      if (label) label.textContent = open ? closeText : openText;
      return;
    }

    if (!action.contains(event.target)) {
      element.setAttribute("aria-expanded", "false");
      element.setAttribute("aria-label", openText);
      action.dataset.open = "false";
      if (label) label.textContent = openText;
    }
  });
}
