const searchInput = document.getElementById("searchInput");
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Demo shopping cart
// Shopping Cart Functionality

let cart = [];

const cartCountElement = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

document.getElementById("cartToggle").addEventListener("click", () => {
    cartPanel.style.display = "block";
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartPanel.style.display = "none";
});

// Add products to cart
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");

        const name = card.querySelector("h3").textContent;
        const priceText = card.querySelector(".product-bottom span").textContent;
        const price = Number(priceText.replace(/[^\d.]/g, ""));

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ name, price, quantity: 1 });
        }

        updateCart();
    });
});

// Update cart display
function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <strong>${item.name}</strong>
                    <p>₹${item.price} × ${item.quantity}</p>
                </div>

                <div>
                    <button onclick="changeQuantity(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                    <button onclick="removeItem(${index})">✕</button>
                </div>
            </div>
        `;
    });

    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    cartCountElement.textContent = totalQuantity;
    cartTotal.textContent = totalPrice;
}

// Change quantity
function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// Remove product
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// Clear cart
document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    updateCart();
    });
// Search and category filters
const productCards = document.querySelectorAll(".product-card");
const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "All";

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();

    let visibleCount = 0;

    productCards.forEach(card => {
        const productName = card.textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = productName.includes(searchText);
        const matchesCategory =
            activeCategory === "All" || category === activeCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    const noResults = document.getElementById("noResults");

    if (noResults) {
        noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
}

searchInput.addEventListener("input", filterProducts);

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        filterProducts();
    });
});
// Product Details Popup
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.getElementById("modalName").textContent =
            button.dataset.name;

        document.getElementById("modalCategory").textContent =
            button.dataset.category;

        document.getElementById("modalPrice").textContent =
            "₹" + button.dataset.price;

        document.getElementById("modalDescription").textContent =
            button.dataset.description;

        productModal.style.display = "flex";
    });
});

// Close popup using the X button
closeModal.addEventListener("click", () => {
    productModal.style.display = "none";
});

// Close popup by clicking outside it
productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        productModal.style.display = "none";
    }
});
// Seller Dashboard Functionality

const productForm = document.getElementById("productForm");
const sellerProductList = document.getElementById("sellerProductList");

let sellerProducts = [];

productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("newProductName").value;
    const price = document.getElementById("newProductPrice").value;
    const category = document.getElementById("newProductCategory").value;
    const description = document.getElementById("newProductDescription").value;

    const product = {
        name,
        price,
        category,
        description
    };

    sellerProducts.push(product);

    displaySellerProducts();

    productForm.reset();
});

function displaySellerProducts() {
    sellerProductList.innerHTML = "";

    sellerProducts.forEach((product, index) => {
        sellerProductList.innerHTML += `
            <div class="seller-product">
                <h4>${product.name}</h4>
                <p>₹${product.price}</p>
                <p>${product.category}</p>
                <p>${product.description}</p>
                <button onclick="deleteSellerProduct(${index})">
                    Remove
                </button>
            </div>
        `;
    });
}

function deleteSellerProduct(index) {
    sellerProducts.splice(index, 1);
    displaySellerProducts();
}