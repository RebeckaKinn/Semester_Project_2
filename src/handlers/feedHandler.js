export function filterListener() {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const element = document.querySelector("#filter-button");
    const action = document.querySelector("#filter");
    if (!element || !action) return;

    if (event.target.closest("#filter-button")) {
      const open = element.getAttribute("aria-expanded") !== "true";
      element.setAttribute("aria-expanded", String(open));
      action.dataset.open = String(open);
      element.setAttribute("aria-label", open ? "Close filter" : "Open filter");
      return;
    }

    if (!action.contains(event.target)) {
      element.setAttribute("aria-expanded", "false");
      element.setAttribute("aria-label", "Open filter");
      action.dataset.open = "false";
    }
  });
}
