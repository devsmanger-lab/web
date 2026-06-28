// Estado global de la página maestra
const masterPageState = {
    isNavSticky: false,
    isMobileMenuOpen: false
};

// Inicialización cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    initializeMasterPage();
});

// Función principal de inicialización
function initializeMasterPage() {
    setupMobileMenu();
    setupScrollEffects();
    setupWhatsAppButton();
    setActiveNavLink();
}

// Configurar el menú móvil
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            toggleMobileMenu();
        });

        // Cerrar menú al hacer clic en un enlace (móvil)
        const navLinks = document.querySelectorAll('nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    closeMobileMenu();
                }
            });
        });

        // Cerrar menú al hacer clic fuera de él
        document.addEventListener('click', function(e) {
            if (!nav.contains(e.target) && !menuToggle.contains(e.target)) {
                closeMobileMenu();
            }
        });
    }
}

// Alternar menú móvil
function toggleMobileMenu() {
    const nav = document.querySelector('nav');
    const menuToggle = document.querySelector('.menu-toggle i');

    if (nav) {
        nav.classList.toggle('active');
        masterPageState.isMobileMenuOpen = nav.classList.contains('active');

        // Cambiar ícono del menú
        if (menuToggle) {
            if (masterPageState.isMobileMenuOpen) {
                menuToggle.classList.remove('fa-bars');
                menuToggle.classList.add('fa-times');
            } else {
                menuToggle.classList.remove('fa-times');
                menuToggle.classList.add('fa-bars');
            }
        }
    }
}

// Cerrar menú móvil
function closeMobileMenu() {
    const nav = document.querySelector('nav');
    const menuToggle = document.querySelector('.menu-toggle i');

    if (nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        masterPageState.isMobileMenuOpen = false;

        if (menuToggle) {
            menuToggle.classList.remove('fa-times');
            menuToggle.classList.add('fa-bars');
        }
    }
}

// Configurar efectos de scroll
function setupScrollEffects() {
    window.addEventListener('scroll', handleScroll);

    // Llamar una vez para establecer el estado inicial
    handleScroll();
}

// Manejar el evento de scroll
function handleScroll() {
    handleStickyHeader();
    handleWhatsAppButtonVisibility();
}

// Manejar header pegajoso
function handleStickyHeader() {
    const header = document.querySelector('header');

    if (header) {
        if (window.scrollY > 100) {
            if (!masterPageState.isNavSticky) {
                header.classList.add('sticky-header');
                masterPageState.isNavSticky = true;
            }
        } else {
            if (masterPageState.isNavSticky) {
                header.classList.remove('sticky-header');
                masterPageState.isNavSticky = false;
            }
        }
    }
}

// Manejar visibilidad del botón de WhatsApp
function handleWhatsAppButtonVisibility() {
    const whatsappButton = document.querySelector('.whatsapp-float');

    if (whatsappButton) {
        // Mostrar/ocultar según el scroll (opcional)
        if (window.scrollY > 200) {
            whatsappButton.style.opacity = '1';
            whatsappButton.style.visibility = 'visible';
        } else {
            whatsappButton.style.opacity = '0.7';
        }
    }
}

// Configurar botón de WhatsApp
function setupWhatsAppButton() {
    const whatsappButton = document.querySelector('.whatsapp-float a');

    if (whatsappButton) {
        // Agregar evento de clic para analytics (opcional)
        whatsappButton.addEventListener('click', function() {
            // Aquí se puede agregar tracking de eventos
            console.log('WhatsApp button clicked');
        });

        // Agregar tooltip (opcional)
        whatsappButton.setAttribute('title', 'Contáctanos por WhatsApp');
    }
}

// Establecer enlace activo en la navegación
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.classList.remove('active');

        // Obtener el href del enlace
        const linkHref = link.getAttribute('href');

        // Verificar si coincide con la página actual
        if (linkHref === currentPage ||
            (currentPage === '' && linkHref === 'index.html') ||
            (currentPage === 'index.html' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Función utilitaria para smooth scroll
function smoothScrollTo(element, offset = 0) {
    if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Manejar redimensionamiento de ventana
window.addEventListener('resize', function() {
    // Cerrar menú móvil si se cambia a desktop
    if (window.innerWidth > 768 && masterPageState.isMobileMenuOpen) {
        closeMobileMenu();
    }
});

// Prevenir scroll horizontal en móviles
window.addEventListener('touchmove', function(e) {
    if (masterPageState.isMobileMenuOpen) {
        e.preventDefault();
    }
}, { passive: false });

// Función para mostrar notificaciones (opcional)
function showNotification(message, type = 'info') {
    // Esta función se puede usar en páginas específicas
    console.log(`${type.toUpperCase()}: ${message}`);
}

// Exportar funciones para uso en otras páginas (si es necesario)
window.MasterPage = {
    smoothScrollTo,
    showNotification,
    closeMobileMenu,
    setActiveNavLink
};