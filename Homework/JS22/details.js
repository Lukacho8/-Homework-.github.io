import { getData } from "./api.js";

document.querySelector("h1").textContent = `კერძის დეტალები`;

let id = new URLSearchParams(window.location.search).get("id");

async function getDetails() {
  let data = await getData(
    `https://restaurantapi.stepacademy.ge/api/products/${id}`,
  );
  console.log(data);

  const product = data.data;

  document.querySelector(".detailsContainer").innerHTML = `
    <img src="${product.image}" width="300" />
    <h2>${product.name}</h2>
    <p>${product.description}</p>
    <p>Price: ${product.price} ₾</p>
    <p>Rating: ${product.rate}</p>
    <p>Spiciness: ${product.spiciness}</p>
    <p>Vegetarian: ${product.vegeterian ? "Yes" : "No"}</p>
  `;
}

getDetails();
