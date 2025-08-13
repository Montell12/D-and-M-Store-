// wishlist.js - Logic for the dedicated wishlist page

// NOTE: We are including the products array here for simplicity.
// In a real backend application, this would be fetched from a database.
const products = [
    { id: 1, name: "Sneakers", price: 399, image: "images/550 Leather Sneakers in White - New Balance….jpg", description: "Classic and comfortable white leather sneakers." },
    { id: 2, name: "Shirt", price: 150, image: "images/Camiseta de verano para mujer casual con bloques… (1).jpg", description: "A stylish color-block t-shirt for women." },
    { id: 3, name: "Headphones", price: 270, image: "images/Fone De Ouvido Jbl Tune 720bt Bluetooth Bateria De….jpg", description: "High-quality wireless Bluetooth headphones." },
    { id: 4, name: "Backpack", price: 250, image: "images/The official backpack of the streets_ The perfect… (1).jpg", description: "A durable and stylish backpack with a unique design." },
    { id: 5, name: "Smartphone", price: 3500, image: "images/Smartphone Samsung Galaxy A25 Ultra – Velocidade, Imagens Incríveis e Muito Estilo!.jpg", description: "The latest smartphone with a stunning display." },
    { id: 6, name: "Sneaker AF1", price: 500, image: "images/af60cc66-66a8-44e3-a811-3c852ab6d5ff.jpg", description: "The iconic Air Force 1 silhouette." },
    { id: 7, name: "NOCTA", price: 300, image: "images/Drake's Nike NOCTA Glide White Chrome Releases in 2023.jpg", description: "A sleek sneaker from the Nike NOCTA collection." },
    { id: 8, name: "US Nike", price: 450, image: "images/153e7252-c056-4e29-a7eb-20b4c1766216.jpg", description: "High-performance running shoes." },
    { id: 9, name: "Travis Low", price: 500, image: "images/Travis Scott signature sneaker “Jumpman Jack”.jpg", description: "A signature sneaker from Travis Scott's collaboration." },
    { id: 10, name: "J1 low X Travis scott", price: 400, image: "images/shoes.jpeg", description: "A unique take on the classic Jordan 1 Low." },
    { id: 11, name: "Sp5der sweatspants", price: 100, image: "images/Check out this listing I just found on Poshmark….jpg", description: "Comfortable and stylish sweatpants from Sp5der." },
    { id: 12, name: "P STAR", price: 150, image: "images/80182452-cdf3-48d6-b86c-dce5f1bb06d4.jpg", description: "Fashion-forward t-shirt with a bold star graphic." }
];


document.addEventListener("DOMContentLoaded", () => {
    displayWishlistItems();
});

function displayWishlistItems() {
    const container = document.getElementById("wishlist-items");
    const wishlistIds = JSON.parse(localStorage.getItem('d&m-wishlist')) || [];
    
    container.innerHTML = ""; // Clear existing items

    if (wishlistIds.length === 0) {
        container.innerHTML = "<p>Your wishlist is empty. <a href='index.html'>Find something to save!</a></p>";
        return;
    }

    const wishlistedProducts = products.filter(product => wishlistIds.includes(product.id));

    wishlistedProducts.forEach(product => {
        const div = document.createElement("div");
        div.className = "product"; // We can reuse the .product style
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}" />
            <h3>${product.name}</h3>
            <p>GH₵${product.price}</p>
            <button onclick="removeFromWishlist(${product.id})">Remove</button>
        `;
        container.appendChild(div);
    });
}

window.removeFromWishlist = function(productId) {
    let wishlistIds = JSON.parse(localStorage.getItem('d&m-wishlist')) || [];
    const index = wishlistIds.indexOf(productId);

    if (index > -1) {
        wishlistIds.splice(index, 1);
        localStorage.setItem('d&m-wishlist', JSON.stringify(wishlistIds));
        displayWishlistItems(); // Re-render the list
    }
}