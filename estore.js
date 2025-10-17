// let cart = [];

// // Search filter
// document.getElementById("searchInput").addEventListener("keyup", function() {
//   let input = this.value.toLowerCase();
//   let cards = document.querySelectorAll(".card");
//   cards.forEach(card => {
//     let text = card.innerText.toLowerCase();
//     card.style.display = text.includes(input) ? "block" : "none";
//   });
// });

// // Add to Cart
// document.querySelectorAll(".add-to-cart").forEach(button => {
//   button.addEventListener("click", () => {
//     const card = button.closest(".card");
//     const name = card.querySelector("h3").textContent;
//     const price = card.querySelector(".price").textContent;
//     const stockElement = card.querySelector(".stock span");

//     let stock = parseInt(stockElement.textContent);
//     if (stock > 0) {
//       stock--;
//       stockElement.textContent = stock;
//       cart.push({ name, price });
//       updateCart();
//       alert(name + " added to cart!");
//     } else {
//       alert("Sorry, " + name + " is out of stock!");
//     }
//   });
// });

// // Buy Now
// document.querySelectorAll(".buy-now").forEach(button => {
//   button.addEventListener("click", () => {
//     const card = button.closest(".card");
//     const name = card.querySelector("h3").textContent;
//     const price = card.querySelector(".price").textContent;
//     const stockElement = card.querySelector(".stock span");

//     let stock = parseInt(stockElement.textContent);
//     if (stock > 0) {
//       stock--;
//       stockElement.textContent = stock;
//       alert("You purchased " + name + " for " + price);
//     } else {
//       alert("Sorry, " + name + " is out of stock!");
//     }
//   });
// });

// // Update Cart display
// function updateCart() {
//   const cartList = document.getElementById("cart-items");
//   cartList.innerHTML = "";
//   cart.forEach((item, index) => {
//     let li = document.createElement("li");
//     li.textContent = item.name + " - " + item.price;
//     cartList.appendChild(li);
//  });
// }

let cart = [];

// 🔍 Search filter
document.getElementById("searchInput").addEventListener("keyup", function() {
  let input = this.value.toLowerCase();
  let cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    let text = card.innerText.toLowerCase();
    card.style.display = text.includes(input) ? "block" : "none";
  });
});

// 🛒 Add to Cart
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const name = card.querySelector("h3").textContent;
    const price = card.querySelector(".price").textContent;
    const stockElement = card.querySelector(".stock span");

    let stock = parseInt(stockElement.textContent);
    if (stock > 0) {
      stock--;
      stockElement.textContent = stock;
      cart.push({ name, price });
      updateCart();
      alert(name + " added to cart!");
    } else {
      alert("Sorry, " + name + " is out of stock!");
    }
  });
});

// 💳 Buy Now → Go to payment page
document.querySelectorAll(".buy-now").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const name = card.querySelector("h3").textContent;
    const price = card.querySelector(".price").textContent;
    const stockElement = card.querySelector(".stock span");

    let stock = parseInt(stockElement.textContent);
    if (stock > 0) {
      stock--;
      stockElement.textContent = stock;

      // ✅ Save selected product to localStorage for Buy Now list
      const buyNowProducts = JSON.parse(localStorage.getItem("buyNowProducts")) || [];
      buyNowProducts.push({ name, price });
      localStorage.setItem("buyNowProducts", JSON.stringify(buyNowProducts));

      // Redirect to payment page
      window.location.href = "buynow.html";
    } else {
      alert("Sorry, " + name + " is out of stock!");
    }
  });
});

// 🧾 Update Cart display
function updateCart() {
  const cartList = document.getElementById("cart-items");
  cartList.innerHTML = "";
  cart.forEach((item) => {
    let li = document.createElement("li");
    li.textContent = item.name + " - " + item.price;
    cartList.appendChild(li);
  });
}
