// Elementos del HTML que vamos a usar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

// ===================== MENÚ Y SCROLL =====================
// Se ejecuta cada vez que el usuario hace scroll
window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;           // cuánto ha bajado el usuario
        let offset = sec.offsetTop - 150;   // dónde empieza la sección (menos un margen por el header fijo)
        let height = sec.offsetHeight;      // alto de la sección
        let id = sec.getAttribute('id');    // "home", "about", "galeria"...

        // Si el scroll está dentro de esta sección...
        if (top >= offset && top < offset + height) {
            // Buscamos el enlace del menú que apunta a esta sección
            let enlace = document.querySelector(`header nav a[href*="${id}"]`);

            // AGREGADO: la galería no tiene enlace en el menú. Si no existe,
            // dejamos marcado el enlace anterior (así no da error).
            if (enlace) {
                navLinks.forEach(link => link.classList.remove('active'));
                enlace.classList.add('active');
            }
        }
    });

    // En pantallas pequeñas, cerramos el menú desplegable al hacer scroll
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};

// Al hacer click en el ícono de hamburguesa: cambia a "X" y muestra/oculta el menú
menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

// ===================== FOTOS DE RESEÑAS =====================
// Si una foto no existe, se muestra el ícono de usuario de antes
document.querySelectorAll('.reviews-box .avatar').forEach(img => {
    const ponerIcono = () => {
        const icono = document.createElement('i');
        icono.className = 'bx bx-user-circle';
        img.replaceWith(icono);
    };
    if (img.complete && img.naturalWidth === 0) ponerIcono();
    else img.addEventListener('error', ponerIcono);
});

// ===================== CARRUSEL =====================
const carrusel = document.querySelector('.carrusel');
const slides = document.querySelectorAll('.carrusel .slide');
const contenedorPuntos = document.querySelector('.carrusel-puntos');
let actual = 0;   // número de la diapositiva visible
let temporizador; // cambia sola cada 5 segundos

// Si falta una imagen, la ocultamos (se ve el fondo oscuro y el texto)
document.querySelectorAll('.carrusel .slide img').forEach(img => {
    img.addEventListener('error', () => { img.style.display = 'none'; });
});

// Creamos un puntito por cada diapositiva
slides.forEach((_, i) => {
    const punto = document.createElement('button');
    punto.className = 'punto';
    punto.setAttribute('aria-label', `Ir a la imagen ${i + 1}`);
    punto.onclick = () => { irA(i); reiniciar(); };
    contenedorPuntos.appendChild(punto);
});
const puntos = contenedorPuntos.querySelectorAll('.punto');

// Muestra la diapositiva número "n" (si se pasa del final, vuelve al inicio)
function irA(n) {
    actual = (n + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('activo', i === actual));
    puntos.forEach((p, i) => p.classList.toggle('activo', i === actual));
}

// (Re)inicia el cambio automático
function reiniciar() {
    clearInterval(temporizador);
    temporizador = setInterval(() => irA(actual + 1), 5000);
}

document.querySelector('.carrusel-btn.prev').onclick = () => { irA(actual - 1); reiniciar(); };
document.querySelector('.carrusel-btn.next').onclick = () => { irA(actual + 1); reiniciar(); };

// Pausa mientras el mouse está encima
carrusel.onmouseenter = () => clearInterval(temporizador);
carrusel.onmouseleave = reiniciar;

// Deslizar con el dedo en el celular
let inicioX = 0;
carrusel.addEventListener('touchstart', e => { inicioX = e.touches[0].clientX; }, { passive: true });
carrusel.addEventListener('touchend', e => {
    const dif = e.changedTouches[0].clientX - inicioX;
    if (Math.abs(dif) > 50) { irA(actual + (dif < 0 ? 1 : -1)); reiniciar(); }
});

irA(0);
reiniciar();