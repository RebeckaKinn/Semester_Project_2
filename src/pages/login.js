import { renderInputField } from "../components/forms/fields.js";
import { WelcomeInfo } from "../components/welcomeInformation.js";

export default function LoginPage() {
  return /*HTML*/ `
    <section class="login-container">
        ${WelcomeInfo()}

          <form action="/login" method="post">
              <h2>Sign In</h2>
              ${renderInputField("Email", "email", "login", "email", "first.last@stud.noroff.no")}
              ${renderInputField("Password", "password", "login", "password", "your_password")}
            <button type="submit" class="max-w-full w-full">Login</button>
             <p>
                <small class="text-(--color-medium-gray)">Don't have an account?</small>
                <a href="#/" class="text-(length:--fontsize-caption) leading-(--lineheight-caption)">Register here</a>
            </p>
           <span id="login_feedback"></span>
          </form>
        
    </section>
  `;
}
