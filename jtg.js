import { kitchenData, popularData } from './data.js';

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCarousel();
    setupCarouselControls();
});

/* ---------------- HOME KITCHEN ---------------- */

function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = "";

    kitchenData.products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
        <div class="product">
            <div class="product-image">
                ${product.image
                ? `<img src="${product.image}" alt="${product.name}"
                        onerror="this.outerHTML='<div class=placeholder-image>No Image</div>'">`
                : `<div class="placeholder-image">No Image</div>`
            }
                ${product.discount ? `<div class="discount-badge">${product.discount}%</div>` : ""}
            </div>

            <div class="product-info">
                <div class="product-header">
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-price">₹${product.price}</span>
                </div>

                <div class="product-footer">
                    <div class="rating-container">
                        <div class="rating-badge">
                            <span class="rating-text"><img src="./assets/star.png" alt="Star" class="star"> 4.7</span>
                        </div>
                        <div class="delivery-time-container">
                            <span class="delivery-time">50-79 min</span>
                        </div>
                    </div>
                    <button class="add-button"><span>+</span></button>
                </div>
            </div>
        </div>
        `;

        card.querySelector(".add-button")
            .addEventListener("click", () => addToCart(product.id));

        grid.appendChild(card);
    });
}

/* ---------------- POPULAR CAROUSEL ---------------- */

let currentIndex = 0;
const itemsPerView = 3;
const cardWidth = 320;
const gap = 30;
let isTransitioning = false;

function renderCarousel() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    track.innerHTML = "";

    const products = popularData.products;

    /* ---- Clone last & first items ---- */
    const headClones = products.slice(-itemsPerView);
    const tailClones = products.slice(0, itemsPerView);

    const finalList = [...headClones, ...products, ...tailClones];

    finalList.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}">
                ${product.discount ? `<div class="discount-badge">${product.discount}%</div>` : ""}
            </div>
            <div class="product-info">
                <div class="product-header">
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-price">₹${product.price}</span>
                </div>
                <div class="product-footer">
                    <span>★ 4.7 | 50-79 min</span>
                    <div class="action-buttons">
                        <button class="icon-btn">−</button>
                        <button class="icon-btn">+</button>
                    </div>
                </div>
            </div>
        `;

        track.appendChild(card);
    });

    /* ---- Start from real first item ---- */
    currentIndex = itemsPerView;
    setTranslate(false);
}

function setTranslate(animate = true) {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    track.style.transition = animate ? "transform 0.45s ease" : "none";
    track.style.transform =
        `translateX(-${currentIndex * (cardWidth + gap)}px)`;
}

function moveCarousel(direction) {
    if (isTransitioning) return;
    isTransitioning = true;

    currentIndex += direction;
    setTranslate(true);

    const totalRealItems = popularData.products.length;

    setTimeout(() => {
        if (currentIndex >= totalRealItems + itemsPerView) {
            currentIndex = itemsPerView;
            setTranslate(false);
        }

        if (currentIndex < itemsPerView) {
            currentIndex = totalRealItems + itemsPerView - 1;
            setTranslate(false);
        }

        isTransitioning = false;
    }, 460);
}

/* ---- Buttons ---- */
function setupCarouselControls() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.addEventListener("click", () => moveCarousel(-1));
    nextBtn.addEventListener("click", () => moveCarousel(1));
}



function updateCarousel() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    const cardWidth = 320;
    const gap = 30;

    track.style.transform =
        `translateX(-${currentIndex * (cardWidth + gap)}px)`;
}


/* ---------------- CART ACTIONS ---------------- */

function addToCart(productId) {
    console.log("Added product:", productId);
    alert(`Product ${productId} added to cart`);
}

function removeItem(productId) {
    console.log("Removed product:", productId);
    alert(`Product ${productId} removed`);
}


const playBtn = document.querySelector(".play-btn");
const video = document.querySelector(".video-wrapper video");

playBtn.addEventListener("click", () => {
    video.play();
    playBtn.style.display = "none";
});
