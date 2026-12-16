export function createWorkState(works) {
  return {
    all: function () {
      return works.map((work) => ({ ...work }));
    },
    fromCategory: function (category_id) {
      if (!category_id) return this.all();
      return works.filter((work) => work.category.id === category_id);
    },
    remove: function (id) {
      works = works.filter((work) => work.id !== id);
    },
  };
}
