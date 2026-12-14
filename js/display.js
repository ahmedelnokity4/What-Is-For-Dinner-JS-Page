function displayRecipe(recipe) {

  document.getElementById("recipe-name").textContent = recipe.name;
  document.getElementById("recipe-description").textContent = recipe.description;
  document.getElementById("difficulty-badge").textContent = recipe.difficulty;
  document.getElementById("category-badge").textContent = recipe.category;
  document.getElementById("prep-time-display").textContent = recipe.prepTime;
  document.getElementById("cook-time-display").textContent = recipe.cookTime;
  document.getElementById("servings-display").textContent = recipe.servings;
  document.getElementById("rating-average").textContent = recipe.ratingsAverage;
  document.getElementById("rating-quantity").textContent = "(" + recipe.ratingsQuantity + " reviews)";

  var image = document.getElementById("recipe-image");
  image.src = recipe.imgCover;
  image.alt = recipe.name;

  var ingredientsHTML = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsHTML = ingredientsHTML +
      '<li class="ingredient-item">' +
        '<div class="ingredient-number">' + (i + 1) + '</div>' +
        '<span>' + recipe.ingredients[i] + '</span>' +
      '</li>';
  }
  document.getElementById("ingredients-list").innerHTML = ingredientsHTML;

  var instructionsHTML = "";
  for (var i = 0; i < recipe.instructions.length; i++) {
    instructionsHTML = instructionsHTML +
      '<div class="step-item">' +
        '<div class="step-number">' + (i + 1) + '</div>' +
        '<p class="step-text">' + recipe.instructions[i] + '</p>' +
      '</div>';
  }
  document.getElementById("instructions-list").innerHTML = instructionsHTML;

  document.getElementById("calories-value").textContent = recipe.nutrition.calories;
  document.getElementById("protein-value").textContent = recipe.nutrition.protein;
  document.getElementById("carbs-value").textContent = recipe.nutrition.carbs;
  document.getElementById("fat-value").textContent = recipe.nutrition.fat;
  document.getElementById("fiber-value").textContent = recipe.nutrition.fiber;
  document.getElementById("sodium-value").textContent = recipe.nutrition.sodium;

  var tipsHTML = "";
  for (var i = 0; i < recipe.tips.length; i++) {
    tipsHTML = tipsHTML +
      '<div class="tip-item">' +
        '<i class="fa-solid fa-circle-check"></i>' +
        '<p>' + recipe.tips[i] + '</p>' +
      '</div>';
  }
  document.getElementById("tips-list").innerHTML = tipsHTML;

  var warning = document.getElementById("time-warning");
  if (recipe.totalTime > 45) {
    warning.classList.remove("d-none");
  } else {
    warning.classList.add("d-none");
  }
}

function showRandomRecipe() {
  var recipe = getRandomRecipe();
  displayRecipe(recipe);

}
