import { loadCategories } from "./api/category.js";
import {
  displayWorks,
  removeWorkFromGallery,
  addWorkToGallery,
} from "./ui/gallery.js";
import { createWorkState } from "./models/workState.js";
import { displayFilters } from "./ui/filter.js";
import { createCategoryState } from "./models/categoryState.js";
import { isAuthenticated, logout } from "./api/auth.js";
import { displayEditMode } from "./ui/editMode.js";
import {
  openModal,
  displayModalWorks,
  displayCategoryOptions,
  showView,
  resetForm,
  removeWorkFromModal,
  addWorkToModal,
} from "./ui/modal.js";
import { loadWorks, deleteWork, addWork } from "./api/work.js";

let categoryState;
let workState;

function handleLoginLinkClick(event) {
  if (!isAuthenticated()) return;

  event.preventDefault();
  logout();
  displayEditMode(false, handleLoginLinkClick);
}

async function init() {
  displayEditMode(isAuthenticated(), handleLoginLinkClick);

  const apiCategories = await loadCategories();

  displayCategoryOptions(apiCategories);

  categoryState = createCategoryState([
    { id: null, name: "Tous" },
    ...apiCategories,
  ]);

  // Charge les travaux depuis l'API au démarrage du site
  workState = createWorkState(await loadWorks());

  displayWorks(workState.all());

  displayFilters(categoryState.all(), (categoryId) => {
    displayWorks(workState.fromCategory(categoryId));
  });

  const editButton = document.querySelector("#edit-button");
  editButton.addEventListener("click", openModal);
  displayModalWorks(workState.all(), handleDeleteWork);

  document
    .querySelector("#add-work-form")
    .addEventListener("submit", handleAddWork);
}

function getErrorMessage(error, action) {
  if (error.status === 401) {
    return "Votre session a expiré. Veuillez vous reconnecter.";
  }
  if (error.status) {
    return `Le serveur a refusé ${action}. Veuillez réessayer plus tard.`;
  }
  return "Impossible de joindre le serveur.";
}

// Supprime un projet côté API puis retire uniquement sa vignette dans les deux galeries
async function handleDeleteWork(workId) {
  const deleteError = document.querySelector("#modal-error");

  try {
    await deleteWork(workId);
    workState.remove(workId);
    removeWorkFromGallery(workId);
    removeWorkFromModal(workId);
    deleteError.hidden = true;
  } catch (error) {
    console.error(error);
    deleteError.textContent = getErrorMessage(error, "la suppression");
    deleteError.hidden = false;
  }
}

function showError(message) {
  const errorMessage = document.querySelector("#add-work-error");
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

async function handleAddWork(event) {
  event.preventDefault();

  const errorMessage = document.querySelector("#add-work-error");
  const image = document.querySelector("#work-image").files[0];
  const title = document.querySelector("#work-title").value.trim();
  const categoryId = document.querySelector("#work-category").value;

  if (!image || !title || !categoryId) {
    showError("Veuillez remplir tous les champs.");
    return;
  }

  if (image.size > 4 * 1024 * 1024) {
    showError("L'image ne doit pas dépasser 4 Mo.");
    return;
  }
  errorMessage.hidden = true;

  const formData = new FormData();
  formData.append("image", image);
  formData.append("title", title);
  formData.append("category", categoryId);

  try {
    const newWork = await addWork(formData);

    const category = categoryState
      .all()
      .find((cat) => cat.id === Number(categoryId));

    const work = {
      ...newWork,
      category: category,
    };

    workState.add(work);
    addWorkToGallery(work);
    addWorkToModal(work, handleDeleteWork);

    resetForm();
    showView("gallery");
  } catch (error) {
    console.error(error);
    showError(getErrorMessage(error, "l'ajout"));
  }
}

init();
