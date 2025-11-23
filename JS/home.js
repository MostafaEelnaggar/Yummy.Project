import { handleCardClick } from "./cardDetails.js";
export async function getMeals() {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    const data = await response.json();

    const htmlContainer = document.querySelector("#htmlContainer");
    htmlContainer.innerHTML = "";

    data.meals.forEach((meal) => {
      htmlContainer.innerHTML += `
        <div class="col-md-3">
          <div class="card card-click position-relative" data-id="${meal.idMeal}">
            <img src="${meal.strMealThumb}" class="w-100" alt="${meal.strMeal}" />
            <div class="card-body p-2 position-absolute d-flex justify-content-center align-items-center">
              <h3 class="card-text text-white fw-bold">${meal.strMeal}</h3>
            </div>
          </div>
        </div>
      `;
    });

    const cards = document.querySelectorAll(".card-click");
    handleCardClick(cards, htmlContainer);
  } catch (error) {
    console.log("Error fetching meals:", error);
  }
}
