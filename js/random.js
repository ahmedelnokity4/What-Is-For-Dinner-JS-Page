var lastIndex = -1;

function getRandomRecipe() {
  var index = Math.floor(Math.random() * recipes.length);

  while (index === lastIndex && recipes.length > 1) {
    index = Math.floor(Math.random() * recipes.length);
  }

  lastIndex = index;
  return recipes[index];
}
