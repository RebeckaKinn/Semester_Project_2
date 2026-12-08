export function renderUserCredits(credits) {
  return /*HTML*/ `
    <div class="flex gap-(--space1-4) items-center rounded-(--radius-xl) 
    border-(--color-primary) border-[1px] px-(--space2-8) py-(--space1-4) bg-(--color-primary-light) 
    max-w-min">
        <small class="">Credits:</small>
        <span class="font-bold">${credits.toLocaleString("nb-NO")}</span>
    </div>
    `;
}
