const gallery = document.querySelector(".gallery");

function createWorkFigure(work) {
  const figure = document.createElement("figure");
  figure.dataset.id = work.id;
  figure.dataset.categoryId = work.category.id;

  const image = document.createElement("img");
  image.src = work.imageUrl;
  image.alt = work.title;

  const caption = document.createElement("figcaption");
  caption.textContent = work.title;

  figure.appendChild(image);
  figure.appendChild(caption);

  return figure;
}

export function displayWorks(worksToDisplay) {
  gallery.innerHTML = "";

  worksToDisplay.forEach((work) => {
    gallery.appendChild(createWorkFigure(work));
  });
}

export function removeWorkFromGallery(workId) {
  const figure = gallery.querySelector(`figure[data-id="${workId}"]`);
  if (figure) figure.remove();
}

// Ajoute une seule figure à la fin de la galerie
export function addWorkToGallery(work) {
  gallery.appendChild(createWorkFigure(work));
}
