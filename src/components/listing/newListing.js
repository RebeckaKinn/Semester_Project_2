import delIcon from "/icons/Delete.svg";

export function generateUrlList(list = []) {
  const container = document.querySelector("#url_list");
  if (!container) return;
  container.innerHTML = list
    .map(
      (item, index) => /*HTML*/ `
    <div class="inline-flex max-w-full items-center gap-(--space1-4) bg-(--color-dark-gray) text-(--color-white) rounded-(--radius-xl) py-(--space1-4) px-(--space2-8) w-fit min-h-[24px]">
      <small class="block max-w-[200px] truncate text-(--color-background)">${item.url}</small>
      ${deleteIcon(index)}
    </div>
    `,
    )
    .join("");
}

function deleteIcon(index) {
  return /*HTML*/ `
        <button
            type="button"
            data-remove-url="${index}"
            aria-label="Remove image URL"
            class="appearance-none border-0 rounded-none bg-transparent p-0 shadow-none min-w-0 shrink-0 w-(--space3-12) h-(--space3-12)">
            <img class="w-(--space3-12) h-(--space3-12)" src="${delIcon}" alt="">
        </button>
    `;
}

export function renderImageURLInput(label, id, name, placeholder) {
  return /*HTML*/ `
    <div class="w-full flex flex-col gap-[5px]">
        <div class="flex flex-col">
        <label for="${id}">${label} <span class="text-(--color-medium-gray) text-(length:--fontsize-caption)">(one URL at a time)</span></label>
        <div id="url_list"></div>
        </div>
        <input
            type="url"
            id="${id}"
            name="${name}"
            autocomplete="off"
            placeholder="${placeholder}"
            pattern="[^?#]+[.](jpe?g|png|gif|webp|avif|svg)([?#].*)?"
            title="Use a direct image URL ending in .jpg, .jpeg, .png, .gif, .webp, .avif, or .svg."
        />
    </div>
  `;
}
