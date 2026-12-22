let modalStack = [];

export function openModal(content, { stack = false } = {}) {
  if (!stack) {
    modalStack.forEach((modal) => modal.remove());
    modalStack = [];
  }

  const modal = document.createElement("div");
  modal.className = "modal-overlay";
  modal.innerHTML = content;

  document.body.classList.add("modal-open");
  document.body.appendChild(modal);
  modalStack.push(modal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("#close-modal-btn")) {
      closeModal(modal);
    }
  });

  return modal;
}

export function closeModal(modal = modalStack[modalStack.length - 1]) {
  const modalIndex = modalStack.indexOf(modal);
  if (modalIndex !== -1) {
    modal.remove();
    modalStack.splice(modalIndex, 1);
  }

  if (modalStack.length === 0) {
    document.body.classList.remove("modal-open");
  }
}
