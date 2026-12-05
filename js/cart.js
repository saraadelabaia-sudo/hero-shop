const addButtons = document.querySelectorAll(".add-to-cart");

const cartBadge = document.querySelector("#cartBadge");
const cartCount = document.querySelector("#cartCount");
const totalItems = document.querySelector("#totalItems");
const cartTotal = document.querySelector("#cartTotal");
const emptyCart = document.querySelector("#emptyCart");
const checkoutButton = document.querySelector("#checkoutButton");

let cartQuantity = 0;
let totalPrice = 0;

addButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();
        const price = Number(button.dataset.price);

        cartQuantity++;
        checkoutButton.disabled = false;
        totalPrice += price;

        cartBadge.textContent = cartQuantity;
        cartCount.textContent = `${cartQuantity} items`;
        totalItems.textContent = cartQuantity;

        cartTotal.textContent = `${totalPrice.toFixed(2)} $`;
        emptyCart.classList.add("d-none");
        emptyCart.classList.remove("d-flex");
    });
});
const clearCartButton = document.querySelector("#clearCart");

clearCartButton.addEventListener("click", function () {
    cartQuantity = 0;
    totalPrice = 0;
    checkoutButton.disabled = true;

    cartBadge.textContent = cartQuantity;
    cartCount.textContent = `${cartQuantity} items`;
    totalItems.textContent = cartQuantity;
    cartTotal.textContent = `${totalPrice.toFixed(2)} $`;
    emptyCart.classList.remove("d-none");
    emptyCart.classList.add("d-flex");
});

