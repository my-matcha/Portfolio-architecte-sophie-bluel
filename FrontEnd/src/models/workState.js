export function createWorkState(works) {
  return {
    all: function () {
      // Renvoie une copie des travaux pour éviter de modifier directement le tableau original
      return works.map((work) => ({ ...work }));
    },
    fromCategory: function (categoryId) {
      if (!categoryId) return this.all();
      return works.filter((work) => work.category.id === categoryId);
    },
    remove: function (id) {
      works = works.filter((work) => work.id !== id);
    },
    add: function (work) {
      works.push(work);
    },
  };
}
