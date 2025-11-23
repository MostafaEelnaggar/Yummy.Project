import {handleAreaClick} from "./cardDetails.js"
export async function getMealsByArea() {
  try {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/list.php?a=list"
    );
    const data = await response.json();

    const htmlContainer = document.querySelector("#htmlContainer");
    htmlContainer.innerHTML = "";

    data.meals.forEach((area) => {
      htmlContainer.innerHTML += `
       <div class="col-md-3">
                <div class="area-content d-flex flex-column align-items-center justify-content-center gap-2 p-3 "data-area="${area.strArea}">
                    <i class="fa-solid fa-house-laptop area-icon text-white"></i>
                    <h3 class="fw-bold text-white ">${area.strArea}</h3>
                </div>
       </div>
      `;
    });

    const cards = document.querySelectorAll(".area-content");
    handleAreaClick(cards, htmlContainer);
  } catch (error) {
    console.log("Error fetching meals by area:", error);
  }
}