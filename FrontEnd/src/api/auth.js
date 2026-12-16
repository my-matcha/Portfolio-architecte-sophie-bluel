import BASE_URL from "./baseUrl.js";

const TOKEN_KEY = "token";

export async function login(email, password) {
  const response = await fetch(`${BASE_URL}/users/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: email,
      password: password,
    }),
  });

  if (!response.ok) {
    const error = new Error("Erreur lors de la connexion");
    error.status = response.status;
    throw error;
    // On lance une erreur si la réponse n'est pas OK
  }

  const data = await response.json();
  localStorage.setItem(TOKEN_KEY, data.token);
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return localStorage.getItem(TOKEN_KEY) !== null;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
