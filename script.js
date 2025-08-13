// Import Firebase modules
import { app } from './firebaseInit.js';
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const products = [
    { 
        id: 1, 
        name: "Sneakers", 
        price: 399, 
        image: "images/550 Leather Sneakers in White - New Balance….jpg",
        description: "Classic and comfortable, these white leather sneakers are a must-have for any wardrobe. Perfect for daily wear."
    },
    { 
        id: 2, 
        name: "Shirt", 
        price: 150, 
        image: "images/Camiseta de verano para mujer casual con bloques… (1).jpg",
        description: "A stylish color-block t-shirt for women, ideal for a casual summer look. Made from soft, breathable cotton."
    },
    { 
        id: 3, 
        name: "Headphones", 
        price: 270, 
        image: "images/Fone De Ouvido Jbl Tune 720bt Bluetooth Bateria De….jpg",
        description: "High-quality wireless Bluetooth headphones with a long-lasting battery. Experience immersive sound on the go."
    },
    { 
        id: 4, 
        name: "Backpack", 
        price: 250, 
        image: "images/The official backpack of the streets_ The perfect… (1).jpg",
        description: "A durable and stylish backpack with a unique design. Features multiple compartments for all your essentials."
    },
    { 
        id: 5, 
        name: "Smartphone", 
        price: 3500, 
        image: "images/Smartphone Samsung Galaxy A25 Ultra – Velocidade, Imagens Incríveis e Muito Estilo!.jpg",
        description: "The latest smartphone with a stunning display, powerful processor, and an incredible camera system. Stay connected in style."
    },
    { id: 6, name: "Sneaker AF1", price: 500, image: "images/af60cc66-66a8-44e3-a811-3c852ab6d5ff.jpg", description: "The iconic Air Force 1 silhouette, a timeless classic for sneaker enthusiasts." },
    { id: 7, name: "NOCTA", price: 300, image: "images/Drake's Nike NOCTA Glide White Chrome Releases in 2023.jpg", description: "A sleek, chrome-detailed sneaker from the exclusive Nike NOCTA collection by Drake." },
    { id: 8, name: "US Nike", price: 450, image: "images/153e7252-c056-4e29-a7eb-20b4c1766216.jpg", description: "High-performance running shoes designed for comfort and speed, featuring advanced cushioning." },
    { id: 9, name: "Travis Low", price: 500, image: "images/Travis Scott signature sneaker “Jumpman Jack”.jpg", description: "The highly anticipated Jumpman Jack, a signature sneaker from Travis Scott's collaboration." },
    { id: 10, name: "J1 low X Travis scott", price: 400, image: "images/shoes.jpeg", description: "A unique take on the classic Jordan 1 Low, designed in collaboration with Travis Scott." },
    { id: 11, name: "Sp5der sweatspants", price: 100, image: "images/Check out this listing I just found on Poshmark….jpg", description: "Comfortable and stylish sweatpants from Sp5der, perfect for a relaxed and trendy look." },
    { id: 12, name: "P STAR", price: 150, image: "images/80182452-cdf3-48d6-b86c-dce5f1bb06d4.jpg", description: "Fashion-forward t-shirt with a bold star graphic, designed to make a statement." }
];

const auth = getAuth(app);

// Load cart from localStorage or initialize an empty array
let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];

// Add these lines right below 'let cart = ...'

let wishlist = []; // Holds the IDs of wishlist items

// Loads the wishlist from localStorage
function loadWishlist() {
    wishlist = JSON.parse(localStorage.getItem('d&m-wishlist')) || [];
}

// Saves the wishlist to localStorage
function saveWishlist() {
    localStorage.setItem('d&m-wishlist', JSON.stringify(wishlist));
}

// Adds or removes an item from the wishlist
window.toggleWishlist = function(productId) {
    event.stopPropagation(); // Prevents other clicks from firing
    const index = wishlist.indexOf(productId);

    if (index > -1) {
        // Item is already in wishlist, so remove it
        wishlist.splice(index, 1);
    } else {
        // Item is not in wishlist, so add it
        wishlist.push(productId);
    }

    saveWishlist();
    loadProducts(); // Re-render products to show the updated heart icon
}

// ===== AUTHENTICATION =====
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in
        const userInfo = document.querySelector('.user-info');
        if(userInfo) {
            document.getElementById("userPhoto").src = user.photoURL || "images/avatar.png";
            document.getElementById("userName").textContent = user.displayName || user.email;
        }

        // Show admin panel if admin
        const isAdmin = user.email === "admin@dmstore.com";
        localStorage.setItem("isAdmin", isAdmin);
        if (isAdmin) {
            const adminPanel = document.getElementById("admin-panel");
            if(adminPanel) adminPanel.classList.remove("hidden");
        }
        // Load products after confirming user is logged in
        loadProducts();
    } else {
        // User is signed out, but only redirect if not on a public page
        const publicPages = ['login.html', 'register.html', 'landing.html'];
        const currentPage = window.location.pathname.split('/').pop();
        if(!publicPages.includes(currentPage)) {
            window.location.href = "login.html";
        }
    }
});

// Attach the logout function to the window object so HTML can call it
window.logout = function () {
    signOut(auth).then(() => {
        localStorage.removeItem("isAdmin");
        window.location.href = "login.html";
    }).catch((error) => {
        alert(error.message);
    });
};

// ===== UI & PRODUCT FUNCTIONS =====

// Function to update the cart count in the header
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountEl = document.getElementById("cart-count");
    if (cartCountEl) {
        cartCountEl.innerText = totalItems;
    }
}

// Function to update the floating cart preview
function updateCartPreview() {
    const previewContainer = document.getElementById("cart-preview-items");
    const totalElement = document.getElementById("cart-preview-total");
    
    // Check if these elements exist before proceeding
    if (!previewContainer || !totalElement) return;

    previewContainer.innerHTML = ""; // Clear existing items
    
    let total = 0;

    if (cart.length === 0) {
        previewContainer.innerHTML = "<p style='padding: 10px;'>Your cart is empty.</p>";
        totalElement.innerText = "Total: GH₵0";
        return;
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-preview-item";
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-preview-item-info">
                <span>${item.name}</span>
                <strong>GH₵${item.price} x ${item.quantity}</strong>
            </div>
        `;
        previewContainer.appendChild(itemDiv);
    });

    totalElement.innerText = `Total: GH₵${total.toFixed(2)}`;
}

// Attach functions that are called from HTML to the window object
window.addToCart = function (el, id) {
    // --- Add to Cart Animation ---
    const productCard = el.closest('.product');
    const productImage = productCard.querySelector('img');
    const cartIcon = document.querySelector('.cart-icon-container .icon');

    // 1. Clone the image
    const imgClone = productImage.cloneNode(true);
    imgClone.classList.add('fly-to-cart');
    document.body.appendChild(imgClone);

    // 2. Get positions
    const startPos = productImage.getBoundingClientRect();
    const endPos = cartIcon.getBoundingClientRect();

    // 3. Set initial position of the clone
    imgClone.style.left = `${startPos.left}px`;
    imgClone.style.top = `${startPos.top}px`;
    imgClone.style.width = `${startPos.width}px`;
    imgClone.style.height = `${startPos.height}px`;

    // 4. Animate to the cart icon
    requestAnimationFrame(() => {
        imgClone.style.left = `${endPos.left + 10}px`;
        imgClone.style.top = `${endPos.top + 10}px`;
        imgClone.style.width = '20px';
        imgClone.style.height = '20px';
        imgClone.style.opacity = '0';
    });

    // 5. Remove the clone after animation
    setTimeout(() => {
        imgClone.remove();
    }, 1000); // Animation duration is 1s

    // --- Original Cart Logic ---
    const product = products.find(p => p.id === id);
    if (!product) return;

    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    // Save to localStorage and update UI
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
    updateCartCount();
    updateCartPreview();
};

window.searchProducts = function () {
    const query = document.getElementById("search").value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(query));
    loadProducts(filtered); // Pass filtered products to be rendered
};

window.addProduct = function () {
    const name = document.getElementById("new-name").value.trim();
    const price = parseFloat(document.getElementById("new-price").value);
    const image = document.getElementById("new-image").value.trim();

    if (!name || !price || !image) {
        alert("Please fill in all fields.");
        return;
    }
    products.push({ id: Date.now(), name, price, image });
    loadProducts(); // Reload all products

    // Clear input fields
    document.getElementById("new-name").value = "";
    document.getElementById("new-price").value = "";
    document.getElementById("new-image").value = "";
};

window.deleteProduct = function (id) {
    const index = products.findIndex(p => p.id === id);
    if (index > -1) {
        products.splice(index, 1);
        loadProducts();
    }
};

// This function renders the product list
function loadProducts(productsToRender = products) {
    const container = document.getElementById("product-list");
    if (!container) return;

    container.innerHTML = "";
    productsToRender.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        
      div.innerHTML = `
          <span 
              class="wishlist-icon ${wishlist.includes(product.id) ? 'saved' : ''}" 
              onclick="toggleWishlist(${product.id})">
              &hearts;
          </span>
          <img src="${product.image}" alt="${product.name}" />
          <h3>${product.name}</h3>
          <p>GH₵${product.price}</p>
          <button onclick="addToCart(this, ${product.id})">Add to Cart</button>
          ${localStorage.getItem("isAdmin") === "true" ? `<button onclick="deleteProduct(${product.id})" style="margin-top:5px;background:#dc2626;color:white;">Delete</button>` : ""}
      `;
        container.appendChild(div);
    });
}

// ===== INITIAL PAGE LOAD =====
document.addEventListener("DOMContentLoaded", () => {
    // Update cart UI on page load
    updateCartCount();
    updateCartPreview();
        loadWishlist();

    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const modal = document.getElementById("contact-success-modal");
            modal.classList.add("show");
            contactForm.reset();
            setTimeout(() => {
                modal.classList.remove("show");
            }, 3000);
        });
    }
});

