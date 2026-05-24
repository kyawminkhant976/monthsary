// ─────────────────────────────────────
//  PASSCODE — correct answer: 25/04/2026
// ─────────────────────────────────────
const CORRECT_PASSCODE = '25042026';
let dateRaw = '';

function pressKey(digit) {
    if (dateRaw.length >= 8) return;
    dateRaw += digit;
    updateDisplay();
}

function deleteKey() {
    dateRaw = dateRaw.slice(0, -1);
    updateDisplay();
}

function updateDisplay() {
    const d = document.getElementById('dateDisplay');
    if (!d) return;
    let s = dateRaw;
    let dd = (s.slice(0, 2) || '').padEnd(2, '_');
    let mm = (s.slice(2, 4) || '').padEnd(2, '_');
    let yyyy = (s.slice(4, 8) || '').padEnd(4, '_');
    d.textContent = dd + ' / ' + mm + ' / ' + yyyy;
}

function checkPasscode() {
    const wrong = document.getElementById('wrongMsg');
    if (dateRaw === CORRECT_PASSCODE) {
        window.location.href = 'home.html';
    } else {
        wrong.classList.add('show');
        dateRaw = '';
        updateDisplay();
        setTimeout(() => wrong.classList.remove('show'), 3000);
    }
}

// ─────────────────────────────────────
//  LIGHTBOX (polaroid page)
// ─────────────────────────────────────
function openLightbox(src, caption) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCaption');
    if (!lb) return;

    lb.classList.remove('open');
    img.src = '';
    img.onload = null;

    img.onload = function () {
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    img.src = src;
    cap.textContent = caption;
}

function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('open');
    document.body.style.overflow = '';
}

// close lightbox when tapping dark background
// ✅ fixed — only fires on lightbox background, not slider
document.addEventListener('click', function (e) {
    const lb = document.getElementById('lightbox');
    if (lb && e.target === lb) {
        closeLightbox();
    }
});

// ─────────────────────────────────────
//  SCROLL FADE-IN (photo cards)
// ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.photo-card');
    if (cards.length === 0) return;
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    cards.forEach(card => observer.observe(card));
});

// ─────────────────────────────────────
//  FLOATING HEARTS (home page)
// ─────────────────────────────────────
function spawnFloatingHearts() {
    const hearts = ['💕', '💗', '💓', '💖', '❤️', '💞', '🌸'];
    setInterval(() => {
        const h = document.createElement('div');
        h.className = 'float-heart';
        h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        h.style.left = (10 + Math.random() * 80) + 'vw';
        h.style.top = (60 + Math.random() * 30) + 'vh';
        h.style.fontSize = (16 + Math.random() * 14) + 'px';
        document.body.appendChild(h);
        setTimeout(() => h.remove(), 1000);
    }, 700);
}

// ─────────────────────────────────────
// FULLSCREEN SNAP SLIDER
// ─────────────────────────────────────

const snapPhotos = [
    'snap-photos/IMG_2924.PNG',
    'snap-photos/IMG_2926.PNG',
    'snap-photos/IMG_3163.PNG',
    'snap-photos/IMG_3182.PNG',
    'snap-photos/IMG_3371.PNG',
    'snap-photos/IMG_3523.PNG',
    'snap-photos/IMG_3536.PNG',
    'snap-photos/IMG_3556.PNG',
    'snap-photos/IMG_3566.PNG',
    'snap-photos/IMG_3578.PNG',
    'snap-photos/IMG_3582.PNG',
    'snap-photos/IMG_3592.PNG',
    'snap-photos/IMG_3595.PNG',
    'snap-photos/IMG_3599.PNG',
    'snap-photos/IMG_3635.PNG',
    'snap-photos/IMG_3638.PNG',
    'snap-photos/IMG_3639.PNG',
    'snap-photos/IMG_3640.PNG',
    'snap-photos/IMG_3641.PNG',
    'snap-photos/IMG_3642.PNG',
    'snap-photos/IMG_3648.PNG',
    'snap-photos/IMG_3714.PNG',
    'snap-photos/IMG_3727.PNG',
    'snap-photos/IMG_3733.PNG',
    'snap-photos/IMG_3734.jpg',
    'snap-photos/IMG_3735.PNG',
    'snap-photos/IMG_3752.jpg',
    'snap-photos/IMG_3764.jpg',
    'snap-photos/IMG_3765.PNG',
];

let currentIndex = 0;
let touchStartX = 0;
let touchEndX = 0;

function buildSlider() {
    const track = document.getElementById('sliderTrack');

    if (!track) return;

    track.innerHTML = '';

    snapPhotos.forEach(function (src, i) {

        const slide = document.createElement('div');

        slide.className = 'slider-slide';

        slide.innerHTML =
            '<img src="' + src + '" alt="Snap ' + (i + 1) + '">';

        track.appendChild(slide);
    });
}

function openSlider(index) {

    currentIndex = index;

    buildSlider();

    const overlay = document.getElementById('sliderOverlay');

    overlay.classList.add('open');

    document.body.style.overflow = 'hidden';

    goToSlide(index);

    setupSwipe();
}

function closeSlider() {

    const overlay = document.getElementById('sliderOverlay');

    overlay.classList.remove('open');

    document.body.style.overflow = '';
}

function goToSlide(index) {

    const track = document.getElementById('sliderTrack');

    track.style.transform =
        'translateX(-' + (index * 100) + '%)';

    const counter = document.getElementById('sliderCounter');

    counter.textContent =
        (index + 1) + ' / ' + snapPhotos.length;

    currentIndex = index;
}

function slideNext() {

    if (currentIndex < snapPhotos.length - 1) {

        goToSlide(currentIndex + 1);
    }
}

function slidePrev() {

    if (currentIndex > 0) {

        goToSlide(currentIndex - 1);
    }
}

function setupSwipe() {

    const overlay = document.getElementById('sliderOverlay');

    overlay.ontouchstart = function (e) {

        touchStartX = e.changedTouches[0].screenX;
    };

    overlay.ontouchend = function (e) {

        touchEndX = e.changedTouches[0].screenX;

        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > 40) {

            if (diff > 0) {

                slideNext();

            } else {

                slidePrev();
            }
        }
    };
}