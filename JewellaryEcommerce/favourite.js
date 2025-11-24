document.addEventListener("DOMContentLoaded", () => {
  const favContainer = document.getElementById("favContainer");

  let favs = JSON.parse(localStorage.getItem("favourites")) || [];

  if (favs.length === 0) {
    favContainer.innerHTML = "<p style='text-align:center;'>No favourites yet 😢</p>";
    return;
  }

  favs.forEach((item) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <p class="pname">${item.name}</p>
      <b><p class="pprice">${item.price}</p></b>
      <button class="remove-btn">Remove ❌</button>
    `;

    // Remove button functionality
    productDiv.querySelector(".remove-btn").addEventListener("click", () => {
      favs = favs.filter((fav) => fav.name !== item.name);
      localStorage.setItem("favourites", JSON.stringify(favs));
      productDiv.remove();
    });

    favContainer.appendChild(productDiv);
  });
});
