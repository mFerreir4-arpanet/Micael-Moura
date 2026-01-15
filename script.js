// ============================================
// MENU MOBILE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // ============================================
    // FIX IMAGE PATHS FOR GITHUB PAGES (UTF-8 encoding)
    // ============================================
    function fixImagePaths() {
        // Fix background images with data-bg-image attribute (if any remain)
        document.querySelectorAll('[data-bg-image]').forEach(el => {
            const originalPath = el.getAttribute('data-bg-image');
            // Encode URI to handle special characters for GitHub Pages
            const encodedPath = encodeURI(originalPath).replace(/#/g, '%23');
            el.style.backgroundImage = `url('${encodedPath}')`;
        });
    }
    
    fixImagePaths();
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        
        // Fechar menu ao clicar em um link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }
    
    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
    
    // ============================================
    // ACTIVE PAGE HIGHLIGHT
    // ============================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // ============================================
    // ANIMATED COUNTER
    // ============================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16); // 60fps
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    // Observar quando os números entram na viewport
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0) {
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    const target = parseInt(entry.target.dataset.target);
                    animateCounter(entry.target, target);
                    entry.target.dataset.animated = 'true';
                }
            });
        }, observerOptions);
        
        statNumbers.forEach(stat => {
            observer.observe(stat);
        });
    }
    
    // ============================================
    // CARROSSEL DE PROJETOS
    // ============================================
    function initProjectsCarousel() {
        const carousel = document.getElementById('projectsCarousel');
        const prevBtn = document.getElementById('projectsCarouselPrev');
        const nextBtn = document.getElementById('projectsCarouselNext');
        const indicators = document.getElementById('projectsCarouselIndicators');
        
        if (!carousel) {
            console.log('Carrossel de projetos não encontrado');
            return;
        }
        
        const slides = carousel.querySelectorAll('.project-slide');
        if (slides.length === 0) return;
        
        let currentIndex = 0;
        let autoPlayInterval;
        
        function goToSlide(index) {
            slides[currentIndex].classList.remove('active');
            if (indicators) {
                const indicatorBtns = indicators.querySelectorAll('.carousel-indicator');
                if (indicatorBtns[currentIndex]) {
                indicatorBtns[currentIndex].classList.remove('active');
                }
            }
            
            currentIndex = index;
            
            slides[currentIndex].classList.add('active');
            if (indicators) {
                const indicatorBtns = indicators.querySelectorAll('.carousel-indicator');
                if (indicatorBtns[currentIndex]) {
                indicatorBtns[currentIndex].classList.add('active');
                }
            }
        }
        
        function nextSlide() {
            const nextIndex = (currentIndex + 1) % slides.length;
            goToSlide(nextIndex);
        }
        
        function prevSlide() {
            const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
            goToSlide(prevIndex);
        }
        
        if (nextBtn) nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            nextSlide();
        });
        if (prevBtn) prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            prevSlide();
        });
        
        // Indicadores clicáveis
        if (indicators) {
            const indicatorBtns = indicators.querySelectorAll('.carousel-indicator');
            indicatorBtns.forEach((indicator, index) => {
                indicator.addEventListener('click', (e) => {
                    e.preventDefault();
                    goToSlide(index);
                    stopAutoPlay();
                    startAutoPlay();
                });
            });
        }
        
        // Auto-play (5 segundos)
        function startAutoPlay() {
            stopAutoPlay();
            autoPlayInterval = setInterval(nextSlide, 5000);
        }
        
        function stopAutoPlay() {
            clearInterval(autoPlayInterval);
        }
        
        startAutoPlay();
        
        // Pausar no hover
        if (carousel) {
            carousel.addEventListener('mouseenter', stopAutoPlay);
            carousel.addEventListener('mouseleave', startAutoPlay);
        }
    }
    
    initProjectsCarousel();
    
    // ============================================
    // CARROSSEL DE SOFTWARES
    // ============================================
    const softwareData = [
        {
            name: 'AutoCAD',
            category: 'CAD 2D/3D',
            logo: 'images/AutoCad.png',
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#E31E24"/>
                <path d="M20 30 L50 20 L80 30 L80 70 L50 80 L20 70 Z" fill="#FFFFFF" opacity="0.9"/>
                <path d="M30 40 L50 35 L70 40 L70 60 L50 65 L30 60 Z" fill="#E31E24"/>
                <text x="50" y="85" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#FFFFFF" text-anchor="middle">A</text>
            </svg>`
        },
        {
            name: 'Revit',
            category: 'BIM',
            logo: 'images/revit.png',
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#1B5E9E"/>
                <path d="M25 25 L50 20 L75 25 L75 75 L50 80 L25 75 Z" fill="#FFFFFF" opacity="0.95"/>
                <path d="M35 35 L50 32 L65 35 L65 65 L50 68 L35 65 Z" fill="#1B5E9E"/>
                <circle cx="50" cy="50" r="8" fill="#1B5E9E"/>
            </svg>`
        },
        {
            name: 'AltoQi Builder',
            category: 'Projetos Elétricos',
            logo: 'images/Builder.png',
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#2563EB"/>
                <rect x="20" y="25" width="60" height="50" rx="4" fill="#FFFFFF" opacity="0.95"/>
                <rect x="30" y="35" width="40" height="30" rx="2" fill="#2563EB"/>
                <circle cx="50" cy="50" r="6" fill="#FFFFFF"/>
                <path d="M45 50 L48 53 L55 46" stroke="#2563EB" stroke-width="2" fill="none" stroke-linecap="round"/>
            </svg>`
        },
        {
            name: 'Eberick',
            category: 'Estrutural',
            logo: 'images/Eberick.png',
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#DC2626"/>
                <rect x="25" y="30" width="50" height="40" rx="3" fill="#FFFFFF" opacity="0.95"/>
                <rect x="30" y="35" width="40" height="30" rx="2" fill="#DC2626"/>
                <line x1="35" y1="45" x2="65" y2="45" stroke="#FFFFFF" stroke-width="2"/>
                <line x1="35" y1="55" x2="65" y2="55" stroke="#FFFFFF" stroke-width="2"/>
            </svg>`
        },
        {
            name: 'Dialux',
            category: 'Iluminação',
            logo: 'images/Dialux.png',
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#F59E0B"/>
                <circle cx="50" cy="40" r="18" fill="#FFFFFF" opacity="0.95"/>
                <circle cx="50" cy="40" r="12" fill="#F59E0B"/>
                <path d="M50 25 L50 55 M35 40 L65 40" stroke="#FFFFFF" stroke-width="2"/>
                <rect x="35" y="60" width="30" height="15" rx="2" fill="#FFFFFF" opacity="0.9"/>
            </svg>`
        },
        {
            name: 'Navisworks',
            category: 'Coordenador BIM',
            logo: 'images/Navisworks.png', // Se o arquivo tiver outro nome, ajuste aqui
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#0078D4"/>
                <path d="M25 30 L50 25 L75 30 L75 70 L50 75 L25 70 Z" fill="#FFFFFF" opacity="0.95"/>
                <path d="M30 40 L50 37 L70 40 L70 60 L50 63 L30 60 Z" fill="#0078D4"/>
                <circle cx="50" cy="50" r="6" fill="#FFFFFF"/>
            </svg>`
        },
        {
            name: 'Excel',
            category: 'Cálculos',
            logo: 'images/Excel.png',
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#217346"/>
                <rect x="20" y="25" width="60" height="50" rx="3" fill="#FFFFFF" opacity="0.95"/>
                <line x1="30" y1="35" x2="70" y2="35" stroke="#217346" stroke-width="1.5"/>
                <line x1="30" y1="45" x2="70" y2="45" stroke="#217346" stroke-width="1.5"/>
                <line x1="30" y1="55" x2="70" y2="55" stroke="#217346" stroke-width="1.5"/>
                <line x1="30" y1="65" x2="70" y2="65" stroke="#217346" stroke-width="1.5"/>
                <line x1="50" y1="35" x2="50" y2="65" stroke="#217346" stroke-width="1.5"/>
            </svg>`
        },
        {
            name: 'Project',
            category: 'Gerenciamento',
            logo: 'images/project.png',
            svgLogo: `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
                <rect width="100" height="100" rx="12" fill="#217346"/>
                <rect x="20" y="25" width="60" height="50" rx="3" fill="#FFFFFF" opacity="0.95"/>
                <rect x="25" y="30" width="50" height="8" rx="1" fill="#217346"/>
                <rect x="25" y="42" width="50" height="8" rx="1" fill="#217346"/>
                <rect x="25" y="54" width="50" height="8" rx="1" fill="#217346"/>
                <circle cx="35" cy="34" r="2" fill="#FFFFFF"/>
                <circle cx="35" cy="46" r="2" fill="#FFFFFF"/>
                <circle cx="35" cy="58" r="2" fill="#FFFFFF"/>
            </svg>`
        }
    ];
    
    function initSoftwareCarousel() {
        const carousel = document.getElementById('softwareCarousel');
        const prevBtn = document.getElementById('softwareCarouselPrev');
        const nextBtn = document.getElementById('softwareCarouselNext');
        
        if (!carousel) {
            console.log('Carrossel de softwares não encontrado');
            return;
        }
        
        // Criar itens de software
        softwareData.forEach((software) => {
            const item = document.createElement('div');
            item.className = 'software-item';
            
            // Criar container para logo
            const logoContainer = document.createElement('div');
            logoContainer.className = 'software-logo-container';
            
            // Criar SVG personalizado diretamente (sempre visível)
            const svgContainer = document.createElement('div');
            svgContainer.className = 'software-logo-svg';
            svgContainer.innerHTML = software.svgLogo;
            logoContainer.appendChild(svgContainer);
            
            // Tentar carregar imagem (se existir, substitui o SVG)
            const logoImg = document.createElement('img');
            // Encode URI to handle special characters for GitHub Pages
            const encodedLogoPath = encodeURI(software.logo).replace(/#/g, '%23');
            logoImg.src = encodedLogoPath;
            logoImg.alt = software.name;
            logoImg.className = 'software-logo';
            logoImg.style.display = 'none'; // Escondido por padrão
            
            // Se a imagem carregar, mostrar ela e esconder SVG
            logoImg.onload = function() {
                this.style.display = 'block';
                svgContainer.style.display = 'none';
            };
            
            // Se a imagem não carregar, manter SVG visível
            logoImg.onerror = function() {
                console.warn('Logo de software não encontrado:', software.logo);
                // Try original path without encoding as fallback
                if (this.src !== software.logo) {
                    this.src = software.logo;
                } else {
                    this.style.display = 'none';
                    svgContainer.style.display = 'block';
                }
            };
            
            logoContainer.appendChild(logoImg);
            
            const name = document.createElement('h4');
            name.className = 'software-name';
            name.textContent = software.name;
            
            const category = document.createElement('p');
            category.className = 'software-category';
            category.textContent = software.category;
            
            item.appendChild(logoContainer);
            item.appendChild(name);
            item.appendChild(category);
            carousel.appendChild(item);
        });
        
        // Navegação do carrossel
        let scrollAmount = 0;
        const scrollStep = 200;
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                scrollAmount += scrollStep;
                carousel.scrollTo({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
                if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
                    scrollAmount = 0;
                }
            });
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                scrollAmount -= scrollStep;
                if (scrollAmount < 0) {
                    scrollAmount = carousel.scrollWidth - carousel.clientWidth;
                }
                carousel.scrollTo({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            });
        }
        
        // Auto-scroll suave
        let autoScrollInterval;
        function startAutoScroll() {
            autoScrollInterval = setInterval(() => {
                scrollAmount += scrollStep;
                if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
                    scrollAmount = 0;
                }
                carousel.scrollTo({
                    left: scrollAmount,
                    behavior: 'smooth'
                });
            }, 3000);
        }
        
        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }
        
        startAutoScroll();
        
        // Pausar no hover
        carousel.addEventListener('mouseenter', stopAutoScroll);
        carousel.addEventListener('mouseleave', startAutoScroll);
    }
    
    initSoftwareCarousel();
    
    // ============================================
    // FORMULÁRIO DE CONTATO
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const message = formData.get('message');
            
            // Criar mensagem para WhatsApp
            const whatsappMessage = `Olá! Meu nome é ${name}.\n\n` +
                `E-mail: ${email}\n` +
                `Telefone: ${phone}\n` +
                `Serviço de interesse: ${service}\n\n` +
                `Mensagem:\n${message}`;
            
            const whatsappUrl = `https://wa.me/5564996615405?text=${encodeURIComponent(whatsappMessage)}`;
            
            window.open(whatsappUrl, '_blank');
        });
    }
});

