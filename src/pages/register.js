import { renderInputField } from "../components/forms/fields.js";
import { WelcomeInfo } from "../components/welcomeInformation.js";

export default function RegisterPage() {
  return /*HTML*/ `
    <section class="login-container">
        ${WelcomeInfo()}

          <form action="/register" method="post" id="register-form" autocomplete="off">
              <h2>Create Account</h2>
              ${renderInputField("Name", "new_username", "name", "text", "my_username")}
              ${renderInputField("Email", "new_email", "email", "email", "first.last@stud.noroff.no")}
              ${renderInputField("Password", "new_password", "password", "password", "your_password")}
            <button type="submit" class="max-w-full w-full">Register</button>
            <p>
                <small class="text-(--color-medium-gray)">Already have an account?</small>
                <a href="#/login" class="text-(length:--fontsize-caption) leading-(--lineheight-caption)">Sign in</a>
            </p>
             <span id="register_feedback"></span>
          </form>

    </section>
  `;
}
