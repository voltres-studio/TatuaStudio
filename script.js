// script.js

document.addEventListener('DOMContentLoaded', () => {

    // --- Pre-loader ---
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', () => {
        preloader.classList.add('fade-out');
    });

    // --- Cursor Personalizado ---
    const cursor = document.querySelector('.cursor');
    const interactiveElements = document.querySelectorAll('a, button, .gallery-item, input, textarea');

    // MODIFICADO: Se usa clientY y clientX para un posicionamiento relativo a la ventana
    document.addEventListener('mousemove', e => {
        cursor.style.top = `${e.clientY}px`;
        cursor.style.left = `${e.clientX}px`;
    });

    document.addEventListener('mouseleave', () => {
        cursor.classList.add('hidden');
    });

    // MODIFICADO: Se usa clientY y clientX también aquí para consistencia
    document.addEventListener('mouseenter', e => {
        cursor.style.top = `${e.clientY}px`;
        cursor.style.left = `${e.clientX}px`;
        cursor.classList.remove('hidden');
    });

    interactiveElements.forEach(el => {
        el.addEventListener('mouseover', () => {
            cursor.style.width = '40px';
            cursor.style.height = '40px';
            cursor.style.borderColor = '#555';
            cursor.style.backgroundColor = 'rgba(100, 100, 100, 0.2)';
        });
        el.addEventListener('mouseout', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.borderColor = '#111111';
            cursor.style.backgroundColor = 'transparent';
        });
    });

    // --- Efectos de Scroll ---
    const header = document.querySelector('.header');
    const studioName = document.querySelector('.hero-studio-name');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        if (window.scrollY > 80) {
            studioName.classList.add('hidden');
        } else {
            studioName.classList.remove('hidden');
        }
    });

    // --- Scroll Suave para los enlaces del Menú ---
    const navLinks = document.querySelectorAll('.nav-link, .scroll-down-arrow, .nav-logo');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Animaciones en Scroll con Intersection Observer ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1 });
    animatedElements.forEach(el => { observer.observe(el); });

});