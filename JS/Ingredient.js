import { handleIngredientsClick } from "./cardDetails.js"
export async function getMealsByIngredients() {
    try {
        const response = await fetch(
            "https://www.themealdb.com/api/json/v1/1/list.php?i=list"
        );
        const data = await response.json();

        const htmlContainer = document.querySelector("#htmlContainer");
        htmlContainer.innerHTML = "";

        data.meals.forEach((idIngredient) => {
            htmlContainer.innerHTML += `
       <div class="col-md-3">
            <div class="ingredients-content d-flex flex-column align-items-center justify-content-center gap-2" data-ingredient="${idIngredient.strIngredient}">
                 <i class="fa-solid fa-drumstick-bite area-icon text-white"></i>
                 <h3 class="fw-bold text-white ">${idIngredient.strIngredient}</h3>
                 <p class="card-text text-white text-center fw-medium p-2">
                ${idIngredient.strDescription ? idIngredient.strDescription.slice(0, 100) : ""}
                 </p>
            </div>
        </div>
      `;
        });

        const cards = document.querySelectorAll(".ingredients-content");
        handleIngredientsClick(cards, htmlContainer);
    } catch (error) {
        console.log("Error fetching meals by area:", error);
    }
}