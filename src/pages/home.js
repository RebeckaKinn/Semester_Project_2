import { renderUserCredits } from "../components/profile/information.js";
export default function HomePage() {
  return /*HTML*/ `
    <section>
      <div>testing</div>
      <div>${renderUserCredits(1000)}</div>
    </section>
  `;
}
