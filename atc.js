// =====================
// atc.js - Add To Cart Functionality with persistent cart count and allowing duplicates
// =====================

// ======= CART STORAGE =======
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ======= SELECT ELEMENTS =======
const cartContainer = document.querySelector('.cart-container');
const cartTotal = document.querySelector('.cart-summary h3');
const buyButtons = document.querySelectorAll('.buy-btn');
const cartCount = document.querySelector('.cart-count');

// ======= FUNCTION TO UPDATE CART DISPLAY =======
function updateCartDisplay() {
    if (!cartContainer || !cartTotal) return;

    cartContainer.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="cart-info">
                <h3>${item.name}</h3>
                <div class="price"><span class="new-price">${item.price}$</span></div>
                <div class="rating">${item.rating || ''}</div>
                <button class="remove-btn" data-index="${index}">Remove</button>
            </div>
        `;
        cartContainer.appendChild(cartItem);
    });

    cartTotal.textContent = `Total: ${total}$`;
    updateCartCount();

    const removeButtons = document.querySelectorAll('.remove-btn');
    removeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.target.dataset.index;
            cart.splice(idx, 1);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
        });
    });
}

// ======= UPDATE CART COUNT BADGE =======
function updateCartCount() {
    if(cartCount) {
        cartCount.textContent = cart.length;
    }
}

// ======= ADD TO CART FUNCTION =======
buyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const productCard = e.target.closest('.product-card');
        const img = productCard.querySelector('img').src;
        const name = productCard.querySelector('h3, h4').innerText;
        const priceText = productCard.querySelector('.new-price, .cost').innerText;
        const price = parseFloat(priceText.replace('$', '').trim());
        const ratingDiv = productCard.querySelector('.rating');
        const rating = ratingDiv ? ratingDiv.innerHTML : '';

        // Allow duplicates: always add product to cart
        cart.push({ img, name, price, rating });

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert(`${name} ကို cart ထဲသို့ထည့်ပြီးပါပြီ!`);
    });
});

// ======= INITIALIZE CART DISPLAY AND COUNT =======
updateCartDisplay();
updateCartCount();
