import { renderInputField } from "../components/forms/fields.js";
import { WelcomeInfo } from "../components/welcomeInformation.js";

export default function LoginPage() {
  return /*HTML*/ `
    <section class="login-container">
        ${WelcomeInfo()}

          <form action="/login" method="post" id="login-form" autocomplete="on">
              <h2>Sign In</h2>
              ${renderInputField("Email", "email", "email", "email", "first.last@stud.noroff.no", "", "username")}
              ${renderInputField("Password", "password", "password", "password", "your_password", "", "current-password")}
            <button type="submit" class="max-w-full w-full">Login</button>
             <p>
                <small class="text-(--color-medium-gray)">Don't have an account?</small>
                <a href="#/register" class="text-(length:--fontsize-caption) leading-(--lineheight-caption)">Register here</a>
            </p>
           <span id="login_feedback"></span>
          </form>
        
    </section>
  `;
}
