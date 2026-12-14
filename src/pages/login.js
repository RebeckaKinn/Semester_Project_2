import { renderInputField } from "../components/forms/fields.js";
import { WelcomeInfo } from "../components/welcomeInformation.js";

export default function LoginPage() {
  return /*HTML*/ `
    <section class="login-container">
        ${WelcomeInfo()}

          <form action="/login" method="post">
              <h2>Sign In</h2>
              ${renderInputField("Username", "username", "username", "text", "Username")}
              ${renderInputField("Password", "password", "password", "password", "Password")}
            <button type="submit">Login</button>
          </form>

    </section>
  `;
}
