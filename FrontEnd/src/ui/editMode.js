let onLogoutCallback = function () {};

function onLogout(event) {
  event.preventDefault();
  onLogoutCallback(event);
}

export function displayEditMode(isEditMode, callback) {
  if (callback) onLogoutCallback = callback;

  const editBannerElement = document.querySelector("#edit-banner"),
    editButtonElement = document.querySelector("#edit-button"),
    filterButtonsElement = document.querySelector(".filter-buttons");

  editBannerElement.hidden = !isEditMode;
  editButtonElement.hidden = !isEditMode;

  if (filterButtonsElement) filterButtonsElement.hidden = isEditMode;

  const loginLink = document.querySelector("#login-link");

  if (isEditMode) {
    loginLink.textContent = "logout";

    // Retire l'ancien écouteur pour éviter d'ajouter plusieurs fois le même évènement
    loginLink.removeEventListener("click", onLogout);
    loginLink.addEventListener("click", onLogout);
  } else {
    loginLink.textContent = "login";
    loginLink.removeEventListener("click", onLogout);
  }
}
