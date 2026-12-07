//Buttons

export function renderButton(label, onClick, className = "") {
  return /*HTML*/ `
    <button
      class="${className}"
      onclick="${onClick}">
      ${label}
    </button>
  `;
}
export function altButton(label, onClick) {
  return renderButton(label, onClick, "min-w-0 p-(--space3-12) w-max");
}

export function secondaryButton(label, onClick) {
  return renderButton(
    label,
    onClick,
    "bg-(--color-secondary-background) text-(--color-text)",
  );
}

export function destructiveButton(label, onClick) {
  return renderButton(label, onClick, "bg-(--color-error)");
}

export function createButton(label, onClick) {
  return renderButton(label, onClick, "bg-(--color-success)");
}

export function outlineButton(label, onClick) {
  return renderButton(
    label,
    onClick,
    "bg-[transparent] [border:var(--border-neutral)] text-(--color-dark-gray)",
  );
}

//Links as buttons
const linkBaseClasses = `
  inline-flex min-w-[115px] justify-center items-center max-w-fit
  text-(length:--fontsize-button) leading-(--lineheight-button)
  font-semibold cursor-pointer text-center
  transition-shadow duration-200 ease-in-out hover:shadow-(--shadow-button)
`;

const linkVariants = {
  main: `
     px-(--lineheight-button) rounded-(--radius-medium)
    text-(--color-white) bg-(--color-primary) h-(--space6-32)
  `,
  nav: `
    py-(--space1-4) px-(--space2-8) rounded-(--radius-small)
    text-(--color-white) bg-(--color-primary) h-(--lineheight-h4)
  `,
  outlineNav: `
    py-(--space1-4) px-(--space2-8) rounded-(--radius-small)
    text-(--color-dark-gray) bg-[transparent] [border:var(--border-neutral)] h-(--lineheight-h4)
  `,
};

export function renderLinkButton(
  label,
  href,
  { variant = "main", className = "" } = {},
) {
  return /*HTML*/ `
    <a href="${href}" class="${linkBaseClasses} ${linkVariants[variant]} ${className}">
      ${label}
    </a>
  `;
}

export function navButton(label, href, className = "") {
  return renderLinkButton(label, href, { variant: "nav", className });
}

export function outlineNavButton(label, href, className = "") {
  return renderLinkButton(label, href, {
    variant: "outlineNav",
    className,
  });
}

//Nav links
export function renderHyperLinkNav(label, href, path, currentPath) {
  return /*HTML*/ `
      <a href="${href}" 
        aria-current="${path === currentPath ? "page" : "false"}"
        class="text-(--color-text) aria-[current=page]:text-(--color-primary)">
        ${label}
      </a>
  `;
}
