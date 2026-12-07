import {
  altButton,
  renderButton,
  secondaryButton,
  destructiveButton,
  createButton,
  outlineButton,
} from "../components/buttons.js";

export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div>testing</div>
        ${renderButton("Click me", "alert('Button clicked!')")}
        ${secondaryButton("Secondary", "alert('Secondary button clicked!')")}
        ${destructiveButton("Delete", "alert('Destructive button clicked!')")}
        ${createButton("Create", "alert('Create button clicked!')")}
        ${outlineButton("Outline", "alert('Outline button clicked!')")}
        ${altButton("Bid", "alert('Bid button clicked!')")}
    </section>
  `;
}
