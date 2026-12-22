import { destructiveButton, outlineButton } from "./buttons.js";

export function feedbackMessageBox(title, message, type = "none") {
  const typeClasses = {
    success: "border border-(--color-success) text-center",
    warning: "border border-(--color-warning) text-center",
    error: "border border-(--color-error) text-center",
    modal: "items-start",
    none: "text-center",
  };
  return /*HTML*/ `
        <div class="${typeClasses[type]} feedback-message-box ">
            <h3>${title}</h3>
            <p>${message}</p>
        </div>
    `;
}

export function confirmationModal(title, message) {
  return /*HTML*/ `
        <div class="flex flex-col gap-(--space2-8) p-(--space2-8) max-w-[270px] bg-(--color-white) rounded-(--space2-8)">
            ${feedbackMessageBox(title, message, "modal")}
            <div class="flex justify-between w-full">
                ${outlineButton("Cancel", "", "close-modal-btn")}
                ${destructiveButton("Delete", "", "confirm-delete-listing")}
            </div>
        </div>
    `;
}

export function confirmationPopUp(title, message, onClose) {
  return /*HTML*/ `
        <div class="feedback-message-box border border-(--color-success)">
            ${feedbackMessageBox(title, message)}
            ${outlineButton("OK!", onClose)}
        </div>
    `;
}
