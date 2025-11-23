import { getMealByName, getMealByFirstLetter } from "./api.js";
import { handleCardClick } from "./cardDetails.js";

const htmlContainer = document.querySelector("#htmlContainer");
const loadingScreen = document.querySelector(".loading-screen");

export function initSearch() {
    htmlContainer.innerHTML = `
    <div class="row g-4">
      <div class="col-md-6">
        <input class="but" type="text" id="searchByName" placeholder="Search By Name">
      </div>
      <div class="col-md-6">
        <input class="but" type="text" id="searchByLetter" maxlength="1" placeholder="Search By First Letter">
      </div>
      <div id="searchResults" class="row g-4 mt-3"></div>
    </div>
  `;

    const inputName = document.querySelector("#searchByName");
    const inputLetter = document.querySelector("#searchByLetter");
    const resultsContainer = document.querySelector("#searchResults");

    async function searchByName(query) {
        if (!query) return;
        loadingScreen.classList.remove("d-none");
        const meals = await getMealByName(query);
        resultsContainer.innerHTML = "";
        if (meals && meals.length > 0) {
            meals.forEach((meal) => {
                resultsContainer.innerHTML += `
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
        } else {
            resultsContainer.innerHTML = `<p class="text-white fs-4 text-center">No meals found</p>`;
        }
        loadingScreen.classList.add("d-none");
    }

    async function searchByLetter(letter) {
        if (!letter || letter.length !== 1) return;
        loadingScreen.classList.remove("d-none");
        const meals = await getMealByFirstLetter(letter);
        resultsContainer.innerHTML = "";
        if (meals && meals.length > 0) {
            meals.forEach((meal) => {
                resultsContainer.innerHTML += `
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
        } else {
            resultsContainer.innerHTML = `<p class="text-white fs-4 text-center">No meals found</p>`;
        }
        loadingScreen.classList.add("d-none");
    }
    inputName.addEventListener("input", () => searchByName(inputName.value.trim()));
    inputLetter.addEventListener("input", () => searchByLetter(inputLetter.value.trim()));
}
