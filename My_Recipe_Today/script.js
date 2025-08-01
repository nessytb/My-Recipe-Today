function searchRecipes() {
  const ingredients = document.getElementById("ingredientsInput").value;
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "Loading...";

  fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`)
    .then(response => response.json())
    .then(data => {
      resultsDiv.innerHTML = "";

      if (!data.meals) {
        resultsDiv.innerHTML = "<p>No recipes found. Please try different ingredients.</p>";
        return;
      }

      data.meals.forEach(meal => {
        const recipeCard = document.createElement("div");
        recipeCard.className = "recipe";

        const image = document.createElement("img");
        image.src = meal.strMealThumb;

        const title = document.createElement("h3");
        title.textContent = meal.strMeal;

        const detailsLink = document.createElement("a");
        detailsLink.href = `https://www.themealdb.com/meal/${meal.idMeal}`;
        detailsLink.textContent = "View Full Recipe";
        detailsLink.target = "_blank";

        recipeCard.appendChild(image);
        recipeCard.appendChild(title);
        recipeCard.appendChild(detailsLink);

        resultsDiv.appendChild(recipeCard);
      });
    })
    .catch(error => {
      resultsDiv.innerHTML = `<p>Error fetching recipes: ${error}</p>`;
    });
}
