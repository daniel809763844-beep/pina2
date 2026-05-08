document.addEventListener('DOMContentLoaded', () => {
    
    /* --- ELEMENTOS DOM --- */
    const startOverlay = document.getElementById('start-overlay');
    const startBtn = document.getElementById('start-btn');
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('navLinks');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightboxBtn = document.getElementById('close-lightbox');
    
    /* --- 1. INICIALIZACIÓN --- */
    startBtn.addEventListener('click', () => {
        startOverlay.style.opacity = '0';
        setTimeout(() => { startOverlay.style.display = 'none'; }, 500);

        // Generar confeti inicial
        for(let i=0; i<50; i++) {
            setTimeout(createConfetti, i * 20);
        }
    });

    /* --- 2. MENÚ --- */
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    /* --- 3. CONFETI --- */
    const colors = ['#e91e63', '#ff9800', '#2196f3', '#4caf50', '#ffeb3b', '#9c27b0'];
    
    function createConfetti() {
        const container = document.getElementById('confetti-container');
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        const duration = Math.random() * 3 + 2; 
        confetti.style.animationDuration = duration + 's';
        container.appendChild(confetti);
        setTimeout(() => { confetti.remove(); }, duration * 1000);
    }
    setInterval(createConfetti, 400);

    /* --- 4. LIGHTBOX --- */
    // Función global para poder ser llamada desde el HTML
    window.openLightbox = (element) => {
        const img = element.querySelector('img');
        const caption = element.querySelector('.photo-caption');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = caption.textContent;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    closeLightboxBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
});