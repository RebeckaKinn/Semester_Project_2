export function renderButton(label, onClick) {
  return /*HTML*/ `
    <button
      onclick="${onClick}">
      ${label}
    </button>
  `;
}

//Legge til alternative knapper, endre kun på bakgrunnsfarge, farge, og eventuelt legge til border.

export function renderMainLinkButton(label, href) {
  return /*HTML*/ `
      <a href="${href}" 
        class="min-w-(115px) text-(length:--fontsize-button) leading-(--lineheight-button) font-semibold py-(--space3-12) px-(--lineheight-button) rounded-(--radius-medium) cursor-pointer text-center text-white bg-(--color-primary) transition-shadow duration-200 ease-in-out hover:shadow-(--shadow-button)">
        ${label}
      </a>
  `;
}

export function renderNavButton(label, href) {
  return /*HTML*/ `
      <a href="${href}" 
        class="min-w-(115px) text-(length:--fontsize-button) leading-(--lineheight-button) font-semibold py-(--space1-4) px-(--space2-8) rounded-(--radius-small) cursor-pointer text-center text-white bg-(--color-primary) transition-shadow duration-200 ease-in-out hover:shadow-(--shadow-button)">
        ${label}
      </a>
  `;
}
