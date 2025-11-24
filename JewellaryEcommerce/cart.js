document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cartContainer");
  const totalPriceElem = document.getElementById("totalPrice");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p style='text-align:center;'>Your cart is empty 🛒</p>";
    return;
  }

  let total = 0;

  cart.forEach((item) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <p class="pname">${item.name}</p>
      <b><p class="pprice">₹${item.price.toLocaleString()} x ${item.qty}</p></b>
      <button class="remove-btn">Remove ❌</button>
    `;

    total += item.price * item.qty;

    // remove item
    productDiv.querySelector(".remove-btn").addEventListener("click", () => {
      cart = cart.filter((c) => c.name !== item.name);
      localStorage.setItem("cart", JSON.stringify(cart));
      productDiv.remove();
      updateTotal();
    });

    cartContainer.appendChild(productDiv);
  });

  updateTotal();

  function updateTotal() {
    let newCart = JSON.parse(localStorage.getItem("cart")) || [];
    let newTotal = newCart.reduce((sum, i) => sum + i.price * i.qty, 0);
    totalPriceElem.textContent = `Total: ₹${newTotal.toLocaleString()}`;
  }
});
