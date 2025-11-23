// api.js
export async function getMealByName(name) {
  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    const data = await res.json();
    return data.meals; 
  } catch (error) {
    console.error("Error fetching meal by name:", error);
    return null;
  }
}

export async function getMealByFirstLetter(letter) {
  try {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    const data = await res.json();
    return data.meals; 
  } catch (error) {
    console.error("Error fetching meal by first letter:", error);
    return null;
  }
}
