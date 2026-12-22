import delIcon from "/icons/Delete.svg";

export function generateUrlList(list = []) {
  const container = document.querySelector("#url_list");
  if (list.length === 0 || !container) return;
  container.innerHTML = list
    .map(
      (url) => /*HTML*/ `
    <div class="inline-flex justify-center items-center bg-(--color-dark-gray) text-(--color-white) rounded-(--radius-xl) py-(--space1-4) px-(--space2-8) w-fit">
      <small class="text-(--color-background)">${url} ${deleteIcon()}</small>
    </div>
    `,
    )
    .join("");
}

function deleteIcon(action = "") {
  return /*HTML*/ `
        <button 
            aria-label="Remove image URL"
            onclick="${action}"
            class="appearance-none border-0 rounded-none bg-transparent p-0 shadow-none min-w-0 shrink-0 w-(--space3-12)">
            <img class="w-(--space3-12) h-(--space3-12)" src="${delIcon}" alt="">
        </button>
    `;
}

export function renderImageURLInput(label, id, name, placeholder) {
  return /*HTML*/ `
    <div class="w-full flex flex-col gap-(5px)">
      <label for="${id}">${label} <span class="text-(--color-medium-gray) text-(length:--fontsize-caption)">(one URL at a time)</span></label>
        <div id="url_list"></div>
      <input
        type="url"
        id="${id}"
        name="${name}"
        autocomplete="off"
        placeholder="${placeholder}"
      />
    </div>
  `;
}
