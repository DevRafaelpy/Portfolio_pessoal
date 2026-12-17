"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeButton = document.querySelector("#theme-toggle");
  const themeSymbol = themeButton?.querySelector(".theme-symbol");
  const themeLabel = themeButton?.querySelector(".theme-label");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector("#nav-links");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const projectCards = [
    ...document.querySelectorAll(".project-card[data-category]"),
  ];
  const projectCount = document.querySelector("#project-count");
  const emptyState = document.querySelector("#empty-state");
  const yearLabel = document.querySelector("#current-year");

  // Tema: respeita a escolha salva; caso não exista, começa no tema claro.
  function readSavedTheme() {
    try {
      return localStorage.getItem("portfolio-theme");
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (error) {
      // O site continua funcional mesmo quando o armazenamento está bloqueado.
    }
  }

  function applyTheme(theme, persist = false) {
    const isDark = theme === "dark";
    root.dataset.theme = isDark ? "dark" : "light";

    if (themeButton) {
      themeButton.setAttribute("aria-pressed", String(isDark));
      themeButton.setAttribute(
        "aria-label",
        isDark ? "Ativar tema claro" : "Ativar tema escuro",
      );
    }
    if (themeSymbol) themeSymbol.textContent = isDark ? "☼" : "◐";
    if (themeLabel) themeLabel.textContent = isDark ? "Claro" : "Escuro";
    if (persist) saveTheme(isDark ? "dark" : "light");
  }

  applyTheme(readSavedTheme() === "dark" ? "dark" : "light");
  themeButton?.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
  });

  // Menu compacto: abre, fecha ao navegar e responde à tecla Escape.
  function closeMenu() {
    navLinks?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menu");
  }

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Abrir menu" : "Fechar menu",
    );
    navLinks?.classList.toggle("is-open", !isOpen);
  });

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  // Filtros acessíveis: atualizam aria-pressed, visibilidade e contagem.
  function filterProjects(filter) {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const shouldShow = filter === "todos" || card.dataset.category === filter;
      card.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });

    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    if (projectCount) {
      projectCount.textContent = `${visibleCount} ${visibleCount === 1 ? "projeto exibido" : "projetos exibidos"}`;
    }
    if (emptyState) emptyState.hidden = visibleCount > 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () =>
      filterProjects(button.dataset.filter),
    );
  });

  // O CTA principal seleciona a categoria de dados antes de chegar à seção.
  document.querySelectorAll("[data-project-shortcut]").forEach((link) => {
    link.addEventListener("click", () =>
      filterProjects(link.dataset.projectShortcut),
    );
  });

  // Mantém um fallback legível se alguma imagem local ainda não foi copiada.
  document.querySelectorAll("img.local-image").forEach((image) => {
    const showFallback = () => {
      const fallbackId = image.dataset.fallback;
      const fallback = fallbackId ? document.getElementById(fallbackId) : null;
      if (fallback) fallback.classList.add("is-visible");
      image.hidden = true;
    };

    image.addEventListener("error", showFallback, { once: true });
    if (image.complete && image.naturalWidth === 0) showFallback();
  });

  // Ano do rodapé.
  if (yearLabel) yearLabel.textContent = String(new Date().getFullYear());

  // Revelação discreta de conteúdo; sem esconder nada quando não há suporte.
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("js-enabled");
    const revealElements = document.querySelectorAll(
      ".section-heading, .about-content, .skill-group, .project-card",
    );
    revealElements.forEach((element) => element.classList.add("reveal"));

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    revealElements.forEach((element) => observer.observe(element));
  }
});
