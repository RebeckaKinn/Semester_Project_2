import LogoDesktop from "/logo/Logo_XL.svg";
import LogoMobile from "/logo/Logo_L.svg";

export function WelcomeInfo() {
  return /*HTML*/ `
    <div class="flex flex-col gap-(--space5-24) max-w-[500px] w-full max-[767px]:gap-(--space2-8)">
        <div class="
            flex flex-col 
            gap-(--space2-8)
            max-[767px]:gap-[0px]">
            <h1 class="
                text-(length:--fontsize-display) 
                leading-(--lineheight-display) 
                text-(--color-primary-dark)">
                Welcome to</h1>
            <div class="max-w-[200px] max-[767px]:max-w-[150px]">${renderLogo()}</div>
        </div>
        <p class="flex flex-col flex-wrap max-[767px]:content-center max-[767px]:text-center">
            <small>An auction platform by students - for students.</small>
            <small>Join your peers in auctions!</small>
        </p>
    </div>
    `;
}

function renderLogo() {
  return /*HTML*/ `
    <picture>
      <source media="(max-width: 766px)" srcset="${LogoMobile}">
      <img src="${LogoDesktop}" alt="Bidly" class="object-left">
    </picture>
  `;
}
