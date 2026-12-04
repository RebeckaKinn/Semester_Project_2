import { renderInputField } from "../components/forms/fields.js";

export default function LoginPage() {
  return /*HTML*/ `
    <section>
        <div>Login</div>
        <div>Form testing</div>
        <form>
          ${renderInputField("Username", "username", "username", "text", "Username")}
          ${renderInputField("Password", "password", "password", "password", "Password")}
          </form>
    </section>
  `;
}
