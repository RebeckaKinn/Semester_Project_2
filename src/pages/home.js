import {
  altButton,
  renderButton,
  secondaryButton,
  destructiveButton,
  createButton,
  outlineButton,
  renderLinkButton,
} from "../components/buttons.js";
import {
  feedbackMessageBox,
  confirmationPopUp,
  confirmationModal,
} from "../components/confirmationPopUp.js";

export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div>testing</div>
        ${feedbackMessageBox("This is a success message.", "This is the message content.This is the message content.This is the message content.This is the message content.This is the message content.This is the message content.", "error")}
        ${feedbackMessageBox("Title", "Text here", "modal")}
        ${confirmationModal(
          "Are you sure?",
          "This action cannot be undone. Do you want to proceed?",
          () => {},
          () => {},
        )}
        ${confirmationPopUp(
          "Bid Added!",
          "You successfully placed a bid on this listing. View all your bids on your profile.",
          () => {},
        )}
    </section>
  `;
}
