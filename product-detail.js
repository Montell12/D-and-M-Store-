// product-detail.js
import { products } from './products.js'; // Import the product data

// Function to update the cart count in the header
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById("cart-count");
    if (cartCountElement) {
        cartCountElement.innerText = totalItems;
    }
}

// Function to add a product to the cart
window.addToCartDetail = function(productId) {
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    updateCartCount();
    alert(`${product.name} has been added to your cart!`);
}

// Main function to display the product details
function displayProductDetails() {
    const container = document.getElementById("product-detail-container");
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));

    if (!productId) {
        container.innerHTML = "<p>Product not found. Please return to the <a href='index.html'>homepage</a>.</p>";
        return;
    }

    const product = products.find(p => p.id === productId);

    if (product) {
        container.innerHTML = `
            <div class="product-detail-layout">
                <div class="product-detail-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-detail-info">
                    <h1>${product.name}</h1>
                    <p class="product-price">GH₵${product.price.toFixed(2)}</p>
                    <p class="product-description">${product.description}</p>
                    <button class="add-to-cart-btn" onclick="addToCartDetail(${product.id})">Add to Cart</button>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = "<p>Product not found. Please return to the <a href='index.html'>homepage</a>.</p>";
    }
}

// Run functions when the page is loaded
document.addEventListener("DOMContentLoaded", () => {
    displayProductDetails();
    updateCartCount();
});