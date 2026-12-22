import {
  login,
  logout,
  register,
  getCurrentLogInCredentials,
} from "../api/auth.js";
import { feedbackMessageBox } from "../components/confirmationPopUp.js";

export function LoginListener() {
  const form = document.querySelector("#login-form");
  if (!form) return;

  const feedback = document.querySelector("#login_feedback");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);

    feedback.textContent = "";
    submitButton.disabled = true;

    try {
      await login(formData.get("email"), formData.get("password"));
      window.location.hash = "#/";
    } catch (error) {
      feedback.innerHTML = feedbackMessageBox(
        "Could not log in",
        error.message,
        "error",
      );
    } finally {
      submitButton.disabled = false;
    }
  });
}

export function RegisterListener() {
  const form = document.querySelector("#register-form");
  if (!form) return;

  const feedback = document.querySelector("#register_feedback");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const formData = new FormData(form);

    feedback.textContent = "";
    submitButton.disabled = true;

    try {
      await register(
        formData.get("name"),
        formData.get("email"),
        formData.get("password"),
      );
      window.location.hash = "#/";
    } catch (error) {
      feedback.innerHTML = feedbackMessageBox(
        "Could not create a new account",
        error.message,
        "error",
      );
    } finally {
      submitButton.disabled = false;
    }
  });
}

export function LogoutListener() {
  const button = document.querySelector("#logout-button");
  if (!button) return;

  button.addEventListener("click", () => {
    logout();
    window.location.hash = "#/login";
  });
}

export function checkIfOwner(name = "") {
  const { userName } = getCurrentLogInCredentials();
  return Boolean(userName === name);
}
