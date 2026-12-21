const modal = document.querySelector("#modal");
const closeButton = modal.querySelector(".modal-close-button");
const backButton = modal.querySelector(".modal-back-button");
const galleryView = document.querySelector("#modal-gallery-view");
const formView = document.querySelector("#modal-form-view");
const gallery = galleryView.querySelector("#modal-gallery");
const addButton = galleryView.querySelector("#modal-add");
const form = formView.querySelector("#add-work-form");
const imageInput = form.querySelector("#work-image");
const preview = form.querySelector("#work-image-preview");
const placeholder = form.querySelector(".photo-upload-placeholder");
const categorySelect = form.querySelector("#work-category");

export function showView(name) {
  switch (name) {
    case "gallery":
      galleryView.hidden = false;
      formView.hidden = true;
      backButton.hidden = true;
      break;
    case "form":
      galleryView.hidden = true;
      formView.hidden = false;
      backButton.hidden = false;
      break;
  }
}

// Crée une vignette (image + poubelle) pour un projet
function createModalFigure(work, onDeleteWork) {
  const figure = document.createElement("figure");
  figure.classList.add("modal-work");
  figure.dataset.id = work.id;

  const image = document.createElement("img");
  image.src = work.imageUrl;
  image.alt = work.title;

  const deleteButton = document.createElement("button");
  deleteButton.classList.add("modal-delete");
  deleteButton.setAttribute("aria-label", "Supprimer le projet");
  deleteButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>';
  deleteButton.addEventListener("click", () => {
    onDeleteWork(work.id);
  });

  figure.appendChild(image);
  figure.appendChild(deleteButton);

  return figure;
}

// Vide la galerie de la modale et affiche tous les projets
export function displayModalWorks(works, onDeleteWork) {
  gallery.innerHTML = "";

  for (const work of works) {
    const figure = createModalFigure(work, onDeleteWork);
    gallery.appendChild(figure);
  }
}

// Retire une seule vignette grâce à son ID de projet
export function removeWorkFromModal(workId) {
  const figure = gallery.querySelector(`figure[data-id="${workId}"]`);
  if (figure) figure.remove();
}

// Ajoute une seule vignette à la fin de la galerie de la modale
export function addWorkToModal(work, onDeleteWork) {
  gallery.appendChild(createModalFigure(work, onDeleteWork));
}

export function openModal() {
  showView("gallery");
  modal.hidden = false;
}

export function closeModal() {
  modal.hidden = true;

  // Cache les messages d'erreur à la fermeture de la modale.
  document.querySelector("#modal-error").hidden = true;
  document.querySelector("#add-work-error").hidden = true;
}

closeButton.addEventListener("click", closeModal);
backButton.addEventListener("click", () => showView("gallery"));
addButton.addEventListener("click", () => showView("form"));

export function displayCategoryOptions(categories) {
  categorySelect.innerHTML = "";

  const emptyOption = document.createElement("option");
  emptyOption.value = "";
  emptyOption.textContent = "Sélectionner une catégorie";
  categorySelect.appendChild(emptyOption);

  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    categorySelect.appendChild(option);
  }
}
imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (!file) return;

  preview.src = URL.createObjectURL(file);
  preview.hidden = false;
  placeholder.hidden = true;
});

export function resetForm() {
  form.reset();
  preview.src = "";
  preview.hidden = true;
  placeholder.hidden = false;
}
