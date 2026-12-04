import { renderInputField } from "../components/forms/fields.js";

export default function LoginPage() {
  return /*HTML*/ `
    <section>
        <div>Login</div>
        <div>Form testing</div>
        <form action="/login" method="post">
       
            <h2>Sign In</h2>
            ${renderInputField("Username", "username", "username", "text", "Username")}
            ${renderInputField("Password", "password", "password", "password", "Password")}
         
          <button type="submit">Login</button>
        </form>
    </section>
  `;
}
