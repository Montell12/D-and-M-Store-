// cart.js - Logic for the dedicated cart page

// Get cart from localStorage or initialize an empty array
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

// Function to save the cart to localStorage
function saveCart() {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
}

// Function to display the cart items on the page
function displayCart() {
    const list = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (!list) return;

    list.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        list.innerHTML = "<p>Your cart is empty. <a href='index.html'>Continue Shopping</a></p>";
        totalElement.innerText = "0";
        return;
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>GH₵${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button onclick="updateQuantity(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        list.appendChild(li);
    });

    totalElement.innerText = total.toFixed(2);
}

// Function to change item quantity
window.updateQuantity = function (id, change) {
    const cartItem = cart.find(item => item.id === id);
    if (!cartItem) return;

    cartItem.quantity += change;

    if (cartItem.quantity <= 0) {
        // Remove item if quantity becomes 0 or less
        cart = cart.filter(item => item.id !== id);
    }

    saveCart();
    displayCart(); // Re-render the cart
}

// Function to remove an item from the cart
window.removeFromCart = function (id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    displayCart(); // Re-render the cart
}

// Function to proceed to checkout
function checkout() {
    window.location.href = 'checkout.html';
}

// Initial display when the page loads
document.addEventListener("DOMContentLoaded", () => {
    displayCart();
    document.getElementById("checkoutBtn").addEventListener("click", checkout);
});