import { renderInputField } from "../components/forms/fields.js";
import { WelcomeInfo } from "../components/welcomeInformation.js";

export default function RegisterPage() {
  return /*HTML*/ `
    <section class="login-container">
        ${WelcomeInfo()}

          <form action="/register" method="post">
              <h2>Create Account</h2>
              ${renderInputField("Name", "new_username", "register", "text", "my_username")}
              ${renderInputField("Email", "new_email", "register", "email", "first.last@stud.noroff.no")}
              ${renderInputField("Password", "new_password", "register", "password", "your_password")}
            <button type="submit" class="max-w-full w-full">Register</button>
            <p>
                <small class="text-(--color-medium-gray)">Already have an account?</small>
                <a href="#/" class="text-(length:--fontsize-caption) leading-(--lineheight-caption)">Sign in</a>
            </p>
             <span id="register_feedback"></span>
          </form>

    </section>
  `;
}
