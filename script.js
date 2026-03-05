const openBtn = document.querySelector('.header_top--menu');
const menu = document.querySelector('.header_top--menuopen');
const closeBtn = document.querySelector('.header_top--menuopen--close');
const overlay = document.querySelector('.overlay');

openBtn.addEventListener('click', () => {
    menu.classList.add('active');
    overlay.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    menu.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    menu.classList.remove('active');
    overlay.classList.remove('active');
});




const slider = document.querySelector('.products_slider');
const track = slider.querySelector('.products_slider--top');
let cards = slider.querySelectorAll('.products_slider--top--card');
const dots = slider.querySelectorAll('.products_slider--bottom--dot');

const visible = 4;
const realCount = cards.length;

const cardWidth = 270;
const gap = 18;
const step = cardWidth + gap; // 🔥 главный момент

let index = visible;


// ======================
// КЛОНЫ
// ======================

const firstClones = [...cards]
    .slice(0, visible)
    .map(card => card.cloneNode(true));

const lastClones = [...cards]
    .slice(-visible)
    .map(card => card.cloneNode(true));

lastClones.forEach(card => track.prepend(card));
firstClones.forEach(card => track.append(card));

cards = slider.querySelectorAll('.products_slider--top--card');


// ======================
// MOVE
// ======================

function moveTo(i, animate = true) {
    if (!animate) {
        track.style.transition = 'none';
    } else {
        track.style.transition = 'transform 0.4s ease';
    }

    track.style.transform = 'translateX(-${ step * i}px)';
    index = i;
    const step = 288;
    let index;

    updateDots();
}


// старт
moveTo(index, false);


// ======================
// DOTS
// ======================

dots.forEach((dot, dotIndex) => {
    dot.addEventListener('click', () => {
        moveTo(dotIndex + visible);
    });
});


// ======================
// INFINITE
// ======================

track.addEventListener('transitionend', () => {
    if (index >= realCount + visible) {
        moveTo(visible, false);
    }

    if (index < visible) {
        moveTo(realCount + index, false);
    }
});


// ======================
// ACTIVE DOT
// ======================

function updateDots() {
    let realIndex = (index - visible) % realCount;
    if (realIndex < 0) realIndex += realCount;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[realIndex].classList.add('active');
}