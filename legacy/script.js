// Scroll Reveal Animation
const revealElements = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => revealObserver.observe(el));

// Sticky Navigation
const nav = document.querySelector('.nav-bar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.top = '0';
        nav.style.width = '100%';
        nav.style.borderRadius = '0';
    } else {
        if (window.innerWidth > 992) {
            nav.style.top = '1.5rem';
            nav.style.width = '90%';
            nav.style.borderRadius = '100px';
        }
    }
});

// Mobile Menu Placeholder
const mobileBtn = document.querySelector('.mobile-menu-btn');
mobileBtn.addEventListener('click', () => {
    alert('Menu mobile em desenvolvimento. Navegação disponível na versão desktop.');
});

// Form Submission Placeholder
const form = document.querySelector('.contact-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Enviando...';
    btn.disabled = true;
    
    setTimeout(() => {
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        btn.innerText = originalText;
        btn.disabled = false;
        form.reset();
    }, 2000);
});

// Smooth Scroll for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
