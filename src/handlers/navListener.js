export function burgerMenuListener() {
  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;

    const button = document.querySelector("#burger-menu");
    const menu = document.querySelector("#main-navigation");
    if (!button || !menu) return;

    if (event.target.closest("#burger-menu")) {
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      menu.dataset.open = String(open);
      button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      return;
    }

    if (!menu.contains(event.target)) {
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open menu");
      menu.dataset.open = "false";
    }
  });
}
