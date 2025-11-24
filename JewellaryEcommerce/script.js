
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".fav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("active");
      btn.textContent = btn.classList.contains("active") ? "❤️" : "♡";
    });
  });

  setupFavourites();
  setupCart();
  showDate(); 
  fetchMetalPrices();
});

async function fetchMetalPrices() {
      try {
        // Gold price
        const resGold = await fetch("https://www.goldapi.io/api/XAU/INR", {
          headers: {
            "x-access-token": "BCFQZZW8YCPEVYUND59W876UND59W",
            "Content-Type": "application/json"
          }
        });
        const goldData = await resGold.json();
        const goldPerGram = goldData.price / 31.1034768;
        document.getElementById("gold").textContent =
          "Gold: " + goldPerGram.toFixed(2) + " INR per gram";

        // Silver price
        const resSilver = await fetch("https://www.goldapi.io/api/XAG/INR", {
          headers: {
            "x-access-token": "goldapi-564fysmfof8a4t-io",
            "Content-Type": "application/json"
          }
        });
        const silverData = await resSilver.json();
        const silverPerGram = silverData.price / 31.1034768;
        document.getElementById("silver").textContent =
          "Silver: " + silverPerGram.toFixed(2) + " INR per gram";

      } catch (err) {
        document.getElementById("gold").textContent = "Error fetching gold price";
        document.getElementById("silver").textContent = "Error fetching silver price";
        console.error(err);
      }
    }
    function showDate() {
      let today = new Date();  
      let d = today.getDate(); 
      let m = today.getMonth() + 1; 
      let y = today.getFullYear(); 

      // format as DD/MM/YYYY
      let fullDate = d + "/" + m + "/" + y;

      document.getElementById("date").innerHTML = fullDate;
    }
// -------------------------------
// Favourite Products
function setupFavourites() {
  const favButtons = document.querySelectorAll(".fav-btn");

  favButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const product = e.target.closest(".product");
      const name = product.querySelector(".pname").textContent;
      const price = product.querySelector(".pprice").textContent;
      const img = product.querySelector("img").src;

      const favItem = { name, price, img };

      let favs = JSON.parse(localStorage.getItem("favourites")) || [];
      const exists = favs.some((item) => item.name === name);

      if (!exists) {
        favs.push(favItem);
        localStorage.setItem("favourites", JSON.stringify(favs));
        console.log(`${name} added to favourites ❤️`);
      } else {
        console.log(`${name} is already in favourites!`);
      }
    });
  });
}

// -------------------------------
// Cart Products
function setupCart() {
  const cartButtons = document.querySelectorAll(".add-btn");

  cartButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const product = e.target.closest(".product");
      const name = product.querySelector(".pname").textContent;
      const price = product
        .querySelector(".pprice")
        .textContent.replace(/[₹,]/g, ""); 
      const img = product.querySelector("img").src;

      const cartItem = { name, price: parseInt(price), img, qty: 1 };

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existing = cart.find((item) => item.name === name);

      if (existing) {
        existing.qty += 1; 
      } else {
        cart.push(cartItem);
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${name} added to cart 🛒`);
    });
  });
}
