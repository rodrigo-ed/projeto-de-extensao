/* ── FLOATING NOTES ─────────────────────────────────── */
const notesBg = document.getElementById('notesBg');
const noteChars = ['♩', '♪', '♫', '♬', '𝄞', '𝄢', '𝅘𝅥𝅮'];
for (let i = 0; i < 18; i++) {
    const n = document.createElement('span');
    n.className = 'note';
    n.textContent = noteChars[Math.floor(Math.random() * noteChars.length)];
    n.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${.8 + Math.random() * 1.8}rem;
      animation-duration: ${12 + Math.random() * 18}s;
      animation-delay: ${-Math.random() * 20}s;
    `;
    notesBg.appendChild(n);
}

/* ── NAVBAR SCROLL ──────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── MOBILE MENU ────────────────────────────────────── */
function toggleMenu() {
    const links = document.getElementById('navLinks');
    links.classList.toggle('open');
}
function closeMenu() {
    document.getElementById('navLinks').classList.remove('open');
}

/* ── SCROLL REVEAL ──────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 80);
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });
revealEls.forEach(el => io.observe(el));

/* ── LIGHTBOX ───────────────────────────────────────── */
const galleryImgs = Array.from(document.querySelectorAll('#gallery .gallery-item img'))
    .map(img => ({ src: img.src, alt: img.alt }));
let lbIndex = 0;

function openLightbox(idx) {
    lbIndex = idx;
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lb-img');
    lbImg.src = galleryImgs[idx].src.replace('w=600', 'w=1200');
    lbImg.alt = galleryImgs[idx].alt;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
}
function lbStep(dir) {
    lbIndex = (lbIndex + dir + galleryImgs.length) % galleryImgs.length;
    const lbImg = document.getElementById('lb-img');
    lbImg.style.opacity = '0';
    setTimeout(() => {
        lbImg.src = galleryImgs[lbIndex].src.replace('w=600', 'w=1200');
        lbImg.alt = galleryImgs[lbIndex].alt;
        lbImg.style.opacity = '1';
    }, 150);
}
document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
});
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'ArrowRight') lbStep(1);
    if (e.key === 'ArrowLeft') lbStep(-1);
    if (e.key === 'Escape') closeLightbox();
});

/* ── FORM ───────────────────────────────────────────── */
function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    setTimeout(() => {
        document.getElementById('form-success').style.display = 'block';
        e.target.reset();
        btn.textContent = 'Enviar Mensagem ›';
        btn.disabled = false;
    }, 1200);
}