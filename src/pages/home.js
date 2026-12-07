import { createLink } from "../components/buttons.js";
import {
  feedbackMessageBox,
  confirmationPopUp,
  confirmationModal,
} from "../components/confirmationPopUp.js";

export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div>testing</div>
        ${createLink("Create Listing", "#/create")}
    </section>
  `;
}
