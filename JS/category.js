import { handleCategoryClick } from "./cardDetails.js";
export async function getMealsByCategory() {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    const data = await response.json();

    const htmlContainer = document.querySelector("#htmlContainer");
    htmlContainer.innerHTML = "";

    data.categories.forEach((category) => {
      htmlContainer.innerHTML += `
        <div class="col-md-3">
          <div class="card category-card-click  position-relative" data-name="${category.strCategory}">
            <img src="${category.strCategoryThumb}" class="bg-black w-100" alt="${category.strCategory}" />
            <div class="card-body p-2 position-absolute d-flex flex-column justify-content-center align-items-center">
              <h3 class="card-text text-white fw-bold">${category.strCategory}</h3>
              <p class="card-text text-white text-center fw-medium p-2">${category.strCategoryDescription.slice(0, 100)} </p>
            </div>
          </div>
        </div>
      `;
    });

    const cards = document.querySelectorAll(".category-card-click");
    handleCategoryClick(cards, htmlContainer);
  } catch (error) {
    console.log("Error fetching meals:", error);
  }
}
