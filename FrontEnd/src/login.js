import { login } from "./api/auth.js";

const form = document.querySelector("#login-form");
const errorMessage = document.querySelector("#login-error");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;

  try {
    await login(email, password);

    window.location.href = "index.html";
  } catch (error) {
    if (error.status === 401 || error.status === 404) {
      errorMessage.textContent =
        "Erreur dans l'identifiant ou le mot de passe.";
    } else {
      errorMessage.textContent =
        "Une erreur est survenue. Veuillez réessayer plus tard.";
    }
  }
});
