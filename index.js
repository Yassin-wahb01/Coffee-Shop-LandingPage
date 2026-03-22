// ── Mobile menu toggle ──────────────────────────────────────────
const toggleBtn = document.getElementById('toggle-btn');
const mobileMenu = document.getElementById('mobile-menu');
const toggleIcon = document.getElementById('toggle-icon');

let isOpen = false;

toggleBtn.addEventListener('click', () => {
    isOpen = !isOpen;

    if (isOpen) {
        mobileMenu.classList.remove('d-none');
        mobileMenu.classList.add('d-flex');
        toggleIcon.src = './pics/Close menu.png';
    } else {
        mobileMenu.classList.add('d-none');
        mobileMenu.classList.remove('d-flex');
        toggleIcon.src = './pics/Toggle menu.png';
    }
});


// ── Language toggle ─────────────────────────────────────────────
let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage(currentLang);
}

function applyLanguage(lang) {
    const isAr = lang === 'ar';

    // Update <html> direction & lang attribute
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    // Swap all translatable elements
    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
        el.textContent = el.getAttribute(`data-${lang}`);
    });

    // Update both toggle button labels (desktop + mobile)
    const desktopLabel = document.getElementById('lang-label');
    const mobileLabel  = document.getElementById('lang-label-mobile');
    if (desktopLabel) desktopLabel.textContent = isAr ? 'English' : 'عربي';
    if (mobileLabel)  mobileLabel.textContent  = isAr ? 'English' : 'عربي';

    // Arabic needs a more readable font
    document.body.style.fontFamily = isAr
        ? "'Cairo', 'Segoe UI', sans-serif"
        : "'Times New Roman', Times, serif";
}