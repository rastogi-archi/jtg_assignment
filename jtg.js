import { kitchenData, popularData } from './data.js';

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCarousel();
    setupCarouselControls();
    setupVideoControls();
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

    finalList.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.cardIndex = index;

        // Determine rating and time based on product
        let rating = "4.7";
        let time = "50-79 min";
        if (product.name === "Tandoori Chicken") {
            rating = "4.3";
            time = "15-29 min";
        } else if (product.name === "Chilli Chicken") {
            rating = "4.1";
            time = "30-40 min";
        }

        const isMiddleCard = index === itemsPerView + 1;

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
                    <div class="rating-container">
                        <div class="rating-badge">
                            <span class="rating-text"><img src="./assets/star.png" alt="Star" class="star"> ${rating}</span>
                        </div>
                        <div class="delivery-time-container">
                            <span class="delivery-time">${time}</span>
                        </div>
                    </div>
                    ${isMiddleCard ?
                `<div class="quantity-controls">
                            <button class="quantity-btn minus">-</button>
                            <span class="quantity">1</span>
                            <button class="quantity-btn plus">+</button>
                        </div>`
                :
                `<button class="add-button"><span>+</span></button>`
            }
                </div>
            </div>
        `;

        track.appendChild(card);
    });

    /* ---- Start from real first item ---- */
    currentIndex = itemsPerView;
    setTranslate(false);
    updateMiddleCardControls();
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
        updateMiddleCardControls();
    }, 460);
}

function updateMiddleCardControls() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    const cards = track.querySelectorAll('.product-card');
    const middleIndex = currentIndex + 1;

    cards.forEach((card, index) => {
        const footer = card.querySelector('.product-footer');
        const existingQuantity = footer.querySelector('.quantity-controls');
        const existingAdd = footer.querySelector('.add-button');

        if (index === middleIndex) {
            // This should be the middle card with quantity controls
            if (!existingQuantity && existingAdd) {
                existingAdd.remove();
                const quantityHTML = `
                    <div class="quantity-controls">
                        <button class="quantity-btn minus">-</button>
                        <span class="quantity">1</span>
                        <button class="quantity-btn plus">+</button>
                    </div>
                `;
                footer.insertAdjacentHTML('beforeend', quantityHTML);
            }
        } else {
            // This should be a regular card with add button
            if (existingQuantity && !existingAdd) {
                existingQuantity.remove();
                const addButtonHTML = `<button class="add-button"><span>+</span></button>`;
                footer.insertAdjacentHTML('beforeend', addButtonHTML);
            }
        }
    });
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


/* ================= VIDEO PLAY / PAUSE ================= */

function setupVideoControls() {
    const playBtn = document.querySelector(".play-btn");
    const video = document.querySelector(".video-wrapper video");
    const videoWrapper = document.querySelector(".video-wrapper");

    if (!playBtn || !video || !videoWrapper) return;

    function toggleVideo() {
        if (video.paused) {
            video.play();
            playBtn.style.display = "none";
            videoWrapper.classList.add("playing");
        } else {
            video.pause();
            playBtn.style.display = "flex";
            videoWrapper.classList.remove("playing");
        }
    }

    /* Click on play button */
    playBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleVideo();
    });

    /* Click on video */
    video.addEventListener("click", toggleVideo);

    /* When video ends */
    video.addEventListener("ended", () => {
        playBtn.style.display = "flex";
        videoWrapper.classList.remove("playing");
    });
}


/* ================= REQUEST DISH MODAL ================= */

const requestDishBtn = document.getElementById('requestDishBtn');
const requestModal = document.getElementById('requestModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const cancelBtn = document.getElementById('cancelBtn');
const requestForm = document.getElementById('requestForm');

// Open modal
requestDishBtn.addEventListener('click', () => {
    requestModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close modal function
function closeModal() {
    requestModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    requestForm.reset();
}

// Close on X button
modalCloseBtn.addEventListener('click', closeModal);

// Close on Cancel button
cancelBtn.addEventListener('click', closeModal);

// Close on form submit
requestForm.addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal();
});

// Close on outside click
requestModal.addEventListener('click', (e) => {
    if (e.target === requestModal) {
        closeModal();
    }
});
