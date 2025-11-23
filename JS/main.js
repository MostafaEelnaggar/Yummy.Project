import { getMeals } from "./home.js";
import { getMealsByCategory } from "./category.js";
import { handleCardClick, handleCategoryClick } from "./cardDetails.js";
import { getMealsByArea } from "./area.js"
import { getMealsByIngredients } from "./Ingredient.js"
import { initSearch } from "./search.js";

// ^ ================================================================
// ^ Navbar Elments
const openNav = document.querySelector(".list-icon-open");
const closeNav = document.querySelector(".list-icon-x");
const sidebar = document.querySelector(".disabledNav");
const navbar = document.querySelector(".navbar");
// ^ ================================================================
// ^ Navbar Event
openNav.addEventListener("click", function () {
  openNav.classList.add("d-none");
  closeNav.classList.remove("d-none");
  sidebar.classList.add("showSidebar");
  navbar.classList.add("showNavbar");
});

closeNav.addEventListener("click", function () {
  openNav.classList.remove("d-none");
  closeNav.classList.add("d-none");
  sidebar.classList.remove("showSidebar");
  navbar.classList.remove("showNavbar");
});
// ^ ================================================================
// ^ Loading Screen
const loadingScreen = document.querySelector(".loading-screen")
window.addEventListener("load", function () {
  loadingScreen.classList.remove("d-none")
  setTimeout(() => {
    loadingScreen.classList.add("d-none")

  }, 1000)
})
// ^ ================================================================
// ^ Loading Event
window.addEventListener("DOMContentLoaded", async function () {
  loadingScreen.classList.remove("d-none");
  await getMeals();
  setTimeout(() => {
    loadingScreen.classList.add("d-none");
  }, 800);
});
// ^ ================================================================
// ^  Elments
const search = document.querySelector("#search")
const category = document.querySelector("#category")
const area = document.querySelector("#area")
const ingredients = document.querySelector("#Ingredients")
const contactUs = document.querySelector("#contactUs")
const htmlContainer = document.querySelector("#htmlContainer")
// ^ ================================================================
// ^ Search Event
// ^ ================================================================
search.addEventListener("click", async function () {
  loadingScreen.classList.remove("d-none");
  await initSearch(); 
  setTimeout(() => loadingScreen.classList.add("d-none"), 500);
});

// ^ Category Event
category.addEventListener("click", async function () {
  loadingScreen.classList.remove("d-none");
  await getMealsByCategory();
  setTimeout(() => loadingScreen.classList.add("d-none"), 500);
});
// ^ ================================================================
// ^ Area Event
area.addEventListener("click", async function () {
  loadingScreen.classList.remove("d-none");
  await getMealsByArea();
  setTimeout(() => loadingScreen.classList.add("d-none"), 500);
});
// ^ ================================================================
// ^ Ingredients Event
ingredients.addEventListener("click", async function () {
  loadingScreen.classList.remove("d-none");
  await getMealsByIngredients();
  setTimeout(() => loadingScreen.classList.add("d-none"), 500);
});
// ^ ================================================================
// ^ Contact Us Event
contactUs.addEventListener("click", function () {
  htmlContainer.innerHTML = `
    <div class="form-container vh-100 d-flex align-items-center justify-content-center">
      <form id="conactForm">
        <div class="row g-4">
          <div class="col-md-6">
            <input id="userName" type="text" class="form-control" placeholder="Enter Your Name">
            <p class="d-none e1 text-danger ps-3 fs-5 fw-normal rounded-3 mt-1">Enter valid Name</p>
          </div>
          <div class="col-md-6">
            <input id="userEmail" type="email" class="form-control" placeholder="Enter Your Email">
            <p class="d-none e2 text-danger ps-3 fs-5 fw-normal rounded-3 mt-1">Enter valid Email</p>
          </div>
          <div class="col-md-6">
            <input id="userNumber" type="text" class="form-control" placeholder="Enter Your phone">
            <p class="d-none e3 text-danger ps-3 fs-5 fw-normal rounded-3 mt-1">Enter valid Phone Number</p>
          </div>
          <div class="col-md-6">
            <input id="userAge" type="text" class="form-control" placeholder="Enter Your Age">
            <p class="d-none e4 text-danger ps-3 fs-5 fw-normal rounded-3 mt-1">Age must be 14 or older</p>
          </div>
          <div class="col-md-6">
            <input id="userPass" type="password" class="form-control" placeholder="Enter Your password">
            <p class="d-none e5 text-danger ps-3 fs-5 fw-normal rounded-3 mt-1">Enter valid Password (6-20 chars)</p>
          </div>
          <div class="col-md-6">
            <input id="reUserPass" type="password" class="form-control" placeholder="Enter Your Repassword">
            <p class="d-none e6 text-danger ps-3 fs-5 fw-normal rounded-3 mt-1">Passwords do not match</p>
          </div>
          <div class="col-12 d-flex justify-content-center">
            <button id="submitBtn" class="form-btn btn btn-outline-danger" disabled>Submit</button>
          </div>
        </div>
      </form>
    </div>
  `;

  // ^ Elements
  const userName = document.querySelector("#userName")
  const userEmail = document.querySelector("#userEmail")
  const userNumber = document.querySelector("#userNumber")
  const userAge = document.querySelector("#userAge")
  const userPass = document.querySelector("#userPass")
  const reUserPass = document.querySelector("#reUserPass")
  const submitBtn = document.querySelector("#submitBtn")
  const error1 = document.querySelector(".e1")
  const error2 = document.querySelector(".e2")
  const error3 = document.querySelector(".e3")
  const error4 = document.querySelector(".e4")
  const error5 = document.querySelector(".e5")
  const error6 = document.querySelector(".e6")

  // ^ Regex
  const nameRegex = /^[a-zA-Z ]{2,30}$/
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneRegex = /^01[0-9]{9}$/
  const passRegex = /^.{6,20}$/

  function checkInput(input, regex, errorMsg) {
    if (!regex.test(input.value.trim())) {
      errorMsg.classList.remove("d-none");
      return false;
    } else {
      errorMsg.classList.add("d-none");
      return true;
    }
  }

  function checkAge() {
    const age = parseInt(userAge.value.trim());
    if (isNaN(age) || age < 14) {
      error4.classList.remove("d-none");
      return false;
    } else {
      error4.classList.add("d-none");
      return true;
    }
  }

  function checkRePass() {
    if (reUserPass.value.trim() !== userPass.value.trim() || reUserPass.value.trim() === "") {
      error6.classList.remove("d-none");
      return false;
    } else {
      error6.classList.add("d-none");
      return true;
    }
  }

  function checkSubmit() {
    submitBtn.disabled = !(
      checkInput(userName, nameRegex, error1) &&
      checkInput(userEmail, emailRegex, error2) &&
      checkInput(userNumber, phoneRegex, error3) &&
      checkAge() &&
      checkInput(userPass, passRegex, error5) &&
      checkRePass()
    );
  }
  // ^ Input Event
  userName.addEventListener("input", () => { checkInput(userName, nameRegex, error1); checkSubmit(); });
  userEmail.addEventListener("input", () => { checkInput(userEmail, emailRegex, error2); checkSubmit(); });
  userNumber.addEventListener("input", () => { checkInput(userNumber, phoneRegex, error3); checkSubmit(); });
  userAge.addEventListener("input", () => { checkAge(); checkSubmit(); });
  userPass.addEventListener("input", () => { checkInput(userPass, passRegex, error5); checkRePass(); checkSubmit(); });
  reUserPass.addEventListener("input", () => { checkRePass(); checkSubmit(); });
});





