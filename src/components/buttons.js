//Buttons
import AddIcon from "/icons/Add.svg";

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

//Links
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
  create: `
    px-(--lineheight-button) rounded-(--radius-medium)
    text-(--color-white) bg-(--color-success) h-(--space6-32)
  `,
};

export function renderLink(label, href, variant = "main") {
  return /*HTML*/ `
    <a href="${href}" class="${linkBaseClasses} ${linkVariants[variant]}">
      ${label}
    </a>
  `;
}

export function createLink(label, href) {
  const content = /*HTML*/ `
    <img src="${AddIcon}" alt="" class="w-(--space4-16) h-(--space4-16) mr-(--space2-8)">
    ${label}
  `;
  return renderLink(content, href, "create");
}

export function navLink(label, href) {
  return renderLink(label, href, "nav");
}

export function outlineNavLink(label, href) {
  return renderLink(label, href, "outlineNav");
}

//Nav links
export function renderHyperLinkNav(label, href, path, currentPath) {
  return /*HTML*/ `
      <a href="${href}" 
        aria-current="${path === currentPath ? "page" : "false"}"
        class="flex items-center text-(--color-text) h-[28px] 
        aria-[current=page]:text-(--color-primary)  
        max-[767px]:aria-[current=page]:border-b-(--color-primary) 
        max-[767px]:border-b-(--color-border)
        max-[767px]:border-b-[1px] 
        max-[767px]:min-w-full">
        ${label}
      </a>
  `;
}
