// ==========================================================================
// 1. TELA DE CARREGAMENTO (LOADER)
// ==========================================================================
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500);
    }
});

document.addEventListener('DOMContentLoaded', () => {

/* ==========================================================================
       2. TEXTO PRINCIPAL DIGITANDO
    ========================================================================== */
    /* Efeito de Máquina de Escrever no Hero */
function iniciarEfeitoDigitacao() {
    const texto = "Transformando ideias em experiências digitais completas.";
    const elemento = document.getElementById("texto-digitado");
    
    // Se o elemento não existir na página, interrompe a execução para evitar erros
    if (!elemento) return;

    // Limpa qualquer texto que esteja dentro do span no HTML
    elemento.textContent = ""; 
    
    let index = 0;
    const velocidade = 40; // Velocidade em ms (menor = mais rápido)

    function digitar() {
        if (index < texto.length) {
            elemento.textContent += texto.charAt(index);
            index++;
            setTimeout(digitar, velocidade);
        }
    }

    setTimeout(digitar, 300);
}

// Garante o disparo mesmo se a página já tiver carregado quando o script rodar
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarEfeitoDigitacao);
} else {
    iniciarEfeitoDigitacao();
}

    /* ==========================================================================
       3. ALTERNÂNCIA DE TEMA (DARK / LIGHT MODE)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    const themeText = themeToggleBtn ? themeToggleBtn.querySelector('.theme-text') : null;

    // Função para atualizar o visual do botão (Ícone e Texto)
    function updateThemeButton(isDark) {
        if (!themeIcon || !themeText) return;
        
        if (isDark) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            themeText.textContent = 'Modo Claro';
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            themeText.textContent = 'Modo Escuro';
        }
    }

    // Recupera a preferência salva no LocalStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeButton(true);
    } else {
        updateThemeButton(false);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            
            if (currentTheme === 'dark') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                updateThemeButton(false);
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                updateThemeButton(true);
            }
        });
    }

    /* ==========================================================================
       4. ANIMAÇÕES DE SCROLL (INTEGRAÇÃO COM .anime-scroll DO CSS)
       ========================================================================== */
    // Seleciona as seções e cards para aplicar a animação de surgimento
    const elementosAnimados = document.querySelectorAll(
        '.sobre-header, .projetos-header, .commit-header, .projeto-card, .card-bio, .card-terminal, .social-frame, .topico-item, .foto-card, .habilidades-tags'
    );

    // Injeta a classe inicial de animação do CSS
    elementosAnimados.forEach(el => el.classList.add('anime-scroll'));

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, observerOptions);

    elementosAnimados.forEach(el => revealObserver.observe(el));
    
    /* ==========================================================================
       5. EFEITO 3D TILT NOS CARDS
       ========================================================================== */
    const cards3D = document.querySelectorAll('.projeto-card, .social-frame, .card-terminal');

    cards3D.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -6; // Inclinação máxima de 6deg
            const rotateY = ((x - centerX) / centerX) * 6;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            card.style.transition = 'transform 0.1s ease-out';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        });
    });

    /* ==========================================================================
       6. EFEITO RIPPLE NOS BOTÕES (ONDA EXPANSIVA AO CLICAR)
       ========================================================================== */
    const botoesRipple = document.querySelectorAll('.contato, .instagram, .github, .btn-instagram-sigam, .btn-codigo');

    // Injeta a animação do efeito ripple no documento
    if (!document.getElementById('ripple-style')) {
        const style = document.createElement('style');
        style.id = 'ripple-style';
        style.innerHTML = `
            @keyframes ripple-animation {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    botoesRipple.forEach(botao => {
        botao.style.position = 'relative';
        botao.style.overflow = 'hidden';

        botao.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const diameter = Math.max(rect.width, rect.height);
            const radius = diameter / 2;

            const circle = document.createElement('span');
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.style.position = 'absolute';
            circle.style.borderRadius = '50%';
            circle.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
            circle.style.transform = 'scale(0)';
            circle.style.animation = 'ripple-animation 600ms linear';
            circle.style.pointerEvents = 'none';

            this.appendChild(circle);

            setTimeout(() => {
                circle.remove();
            }, 600);
        });
    });

    /* ==========================================================================
       7. HEADER DINÂMICO AO ROLAR A PÁGINA
       ========================================================================== */
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
});

// ==========================================
    // 8. MENU MOBILE E HEADER STICKY (CORRIGIDO)
    // ==========================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.links'); // Corrigido para .links (igual ao seu HTML)
    const header = document.querySelector('.header');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Troca o ícone de menu (hamburguer) para fechar (X)
            const icone = mobileMenuBtn.querySelector('i');
            if (icone.classList.contains('fa-bars')) {
                icone.classList.replace('fa-bars', 'fa-times');
            } else {
                icone.classList.replace('fa-times', 'fa-bars');
            }
        });

        // Fecha o menu automaticamente quando clica em um link
        document.querySelectorAll('.links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.replace('fa-times', 'fa-bars');
            });
        });
    }

    