export function handleCardClick(cards, htmlContainer) {
    cards.forEach((card) => {
        const mealId = card.getAttribute("data-id");
        if (!mealId) {
            return
        } else {
            card.addEventListener("click", async function () {
                const mealId = card.getAttribute("data-id");
                const res = await fetch(
                    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`
                );
                const mealData = await res.json();
                const meal = mealData.meals[0];

                let ingredientsHTML = "";

                for (let i = 1; i <= 20; i++) {
                    const ingredient = meal[`strIngredient${i}`];
                    const measure = meal[`strMeasure${i}`];
                    if (ingredient && ingredient.trim() !== "") {
                        ingredientsHTML += `
            <li class="alert alert-info m-2 p-1">${measure} ${ingredient}</li>
          `;
                    }
                }

                htmlContainer.innerHTML = `
        <div class="col-md-4">
          <div class="left-side">
            <img src="${meal.strMealThumb}" class="rounded-3 w-100" alt="${meal.strMeal
                    }">
            <h3 class="card-text text-white fw-bold display-6 mt-2">${meal.strMeal
                    }</h3>
          </div>
        </div>
        <div class="col-md-8">
          <div class="right-side">
            <h2 class="text-white">Instructions</h2>
            <p class="text-white">${meal.strInstructions}</p>
            <h3 class="text-white"><span class="fw-bolder">Area : </span>${meal.strArea
                    }</h3>
            <h3 class="text-white"><span class="fw-bolder">Category : </span>${meal.strCategory
                    }</h3>

            <h3 class="text-white mt-3">Recipes :</h3>
            <ul class="list-unstyled d-flex g-3 flex-wrap">
              ${ingredientsHTML}
            </ul>

            <h3 class="text-white mt-3">Tags :</h3>
            ${meal.strTags
                        ? `<span class="badge bg-danger p-2">${meal.strTags}</span>`
                        : ""
                    }

            <div class="mt-3">
              <a target="_blank" href="${meal.strSource
                    }" class="btn btn-success">Source</a>
              <a target="_blank" href="${meal.strYoutube
                    }" class="btn btn-danger ms-2">Youtube</a>
            </div>
          </div>
        </div>
      `;
            });
        }

    });
}
// ^ Category Section
export async function handleCategoryClick(cards, htmlContainer) {
    cards.forEach((card) => {
        card.addEventListener("click", async function () {
            const categoryName = card.getAttribute("data-name");
            try {
                const response = await fetch(
                    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`
                );
                const data = await response.json();

                htmlContainer.innerHTML = "";
                data.meals.slice(0, 20).forEach((meal) => {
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
                console.log("Error fetching meals by category:", error);
            }
        });
    });
}
// ^ ================================================================
// ^ Area Section
export async function handleAreaClick(cards, htmlContainer) {
    cards.forEach((card) => {
        card.addEventListener("click", async function () {
            const areaName = card.dataset.area;
            try {
                const response = await fetch(
                    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`
                );
                const data = await response.json();

                htmlContainer.innerHTML = "";
                data.meals.slice(0, 20).forEach((meal) => {
                    htmlContainer.innerHTML += `
            <div class="col-md-3">
              <div class="card meal-card position-relative" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="w-100" alt="${meal.strMeal}" />
                <div class="card-body p-2 position-absolute d-flex justify-content-center align-items-center">
                  <h3 class="card-text text-white fw-bold">${meal.strMeal}</h3>
                </div>
              </div>
            </div>
          `;
                });
                const cards = document.querySelectorAll(".meal-card");
                handleCardClick(cards, htmlContainer);
            } catch (error) {
                console.log("Error fetching meals by category:", error);
            }
        });
    });
}
// ^ ================================================================
// ^ Ingredients Section
export async function handleIngredientsClick(cards, htmlContainer) {
    cards.forEach((card) => {
        card.addEventListener("click", async function () {
            const ingredientName = card.dataset.ingredient;
            try {
                const response = await fetch(
                    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredientName}`
                );
                const data = await response.json();

                htmlContainer.innerHTML = "";
                data.meals.slice(0, 20).forEach((meal) => {
                    htmlContainer.innerHTML += `
            <div class="col-md-3">
              <div class="card meal-card position-relative" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" class="w-100" alt="${meal.strMeal}" />
                <div class="card-body p-2 position-absolute d-flex justify-content-center align-items-center">
                  <h3 class="card-text text-white fw-bold">${meal.strMeal}</h3>
                </div>
              </div>
            </div>
          `;
                });
                const cards = document.querySelectorAll(".meal-card");
                handleCardClick(cards, htmlContainer);
            } catch (error) {
                console.log("Error fetching meals by category:", error);
            }
        });
    });
}



