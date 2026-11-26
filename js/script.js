// Link oficial de agendamento da Barbearia Los Manos (Shopping Mestre Álvaro - SMA)
const APP_AGENDAMENTO_URL = "https://agendamentos.bestbarbers.app/barbershop/losmanossma";

let servicoAtual = "Consultoria Visagista Completa";

const bookingModal = document.getElementById("booking-modal");
const bookingBackdrop = document.getElementById("booking-backdrop");
const bookingClose = document.getElementById("booking-close");
const bookingSelectedLabel = document.getElementById("booking-selected-label");
const bookingConfirmBtn = document.getElementById("booking-confirm-btn");
const bookingOptions = document.querySelectorAll(".booking-option");

function selecionarOpcaoModal(servico) {
  servicoAtual = servico || "Consultoria Visagista Completa";
  if (bookingSelectedLabel) {
    bookingSelectedLabel.textContent = servicoAtual;
  }
  bookingOptions.forEach((btn) => {
    const match = btn.dataset.service === servicoAtual;
    btn.classList.toggle("selected", match);
  });
}

function abrirAgendamento(servico) {
  selecionarOpcaoModal(servico);
  if (!bookingModal) {
    window.open(APP_AGENDAMENTO_URL, "_blank", "noopener,noreferrer");
    return;
  }
  bookingModal.classList.add("is-open");
  bookingModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function fecharAgendamento() {
  if (!bookingModal) return;
  bookingModal.classList.remove("is-open");
  bookingModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

bookingOptions.forEach((btn) => {
  btn.addEventListener("click", () => {
    selecionarOpcaoModal(btn.dataset.service);
  });
});

if (bookingBackdrop) bookingBackdrop.addEventListener("click", fecharAgendamento);
if (bookingClose) bookingClose.addEventListener("click", fecharAgendamento);

if (bookingConfirmBtn) {
  bookingConfirmBtn.addEventListener("click", () => {
    window.open(APP_AGENDAMENTO_URL, "_blank", "noopener,noreferrer");
    fecharAgendamento();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bookingModal?.classList.contains("is-open")) {
    fecharAgendamento();
  }
});

// Navbar dinâmica + barra de progresso + botão flutuante
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("scroll-progress-bar");
const floatingBookBtn = document.getElementById("floating-book-btn");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");

function atualizarScrollUI() {
  const scrollY = window.scrollY;
  if (navbar) {
    navbar.classList.toggle("scrolled", scrollY > 36);
  }

  if (floatingBookBtn) {
    floatingBookBtn.classList.toggle("visible", scrollY > 460);
  }

  if (progressBar) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (scrollY / maxScroll) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }

  let currentId = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 135;
    if (scrollY >= top) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    const hrefId = link.getAttribute("href")?.replace("#", "");
    link.classList.toggle("active", hrefId === currentId);
  });
}

window.addEventListener("scroll", atualizarScrollUI, { passive: true });
window.addEventListener("load", atualizarScrollUI);

// Menu mobile
const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  mobileMenu.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });
}

// Consultor interativo de objetivo visagista
const VISAGISM_GOALS = {
  autoridade: {
    badge: "RECOMENDAÇÃO VISAGISTA • EXECUTIVO",
    title: "Linhas estruturadas e contraste limpo",
    desc: "Redução estratégica de volume lateral combinada ao desenho definido da barba, reforçando firmeza na linha do maxilar e postura executiva sem perder naturalidade.",
    service: "Consultoria Visagista Completa"
  },
  naturalidade: {
    badge: "RECOMENDAÇÃO VISAGISTA • PRATICIDADE",
    title: "Caimento orgânico com manutenção leve",
    desc: "Corte planejado na tesoura acompanhando o movimento natural dos fios, para manter o alinhamento durante semanas com poucos minutos de finalização.",
    service: "Corte Visagista"
  },
  mandibula: {
    badge: "RECOMENDAÇÃO VISAGISTA • TERÇO INFERIOR",
    title: "Proporção e firmeza na linha da barba",
    desc: "Desenho estratégico das bochechas, pescoço e bigode para alongar ou estruturar o rosto, equilibrando o terço inferior e destacando os traços.",
    service: "Visagismo de Barba"
  }
};

const finderTabs = document.querySelectorAll(".finder-tab");
const finderResult = document.getElementById("finder-result");
const finderBadge = document.getElementById("finder-badge");
const finderTitle = document.getElementById("finder-title");
const finderDesc = document.getElementById("finder-desc");
const finderService = document.getElementById("finder-service");
const finderCtaBtn = document.getElementById("finder-cta-btn");
let goalServiceSelected = "Consultoria Visagista Completa";

if (finderTabs.length && finderResult) {
  finderTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.goal;
      const data = VISAGISM_GOALS[key];
      if (!data) return;

      finderTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });

      finderResult.classList.add("switching");
      setTimeout(() => {
        if (finderBadge) finderBadge.textContent = data.badge;
        if (finderTitle) finderTitle.textContent = data.title;
        if (finderDesc) finderDesc.textContent = data.desc;
        if (finderService) finderService.textContent = data.service;
        goalServiceSelected = data.service;
        finderResult.classList.remove("switching");
      }, 150);
    });
  });
}

if (finderCtaBtn) {
  finderCtaBtn.addEventListener("click", () => {
    abrirAgendamento(goalServiceSelected);
  });
}

// Botão copiar endereço da Barbearia Los Manos
const copyAddressBtn = document.getElementById("copy-address-btn");
const ADDRESS_TEXT = "Barbearia Los Manos — Av. João Palácio, 300, Piso L2, Shopping Mestre Álvaro, Eurico Salles, Serra - ES, 29160-161";

if (copyAddressBtn) {
  copyAddressBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS_TEXT);
      copyAddressBtn.textContent = "Endereço copiado ✓";
      copyAddressBtn.classList.add("copied");
      setTimeout(() => {
        copyAddressBtn.textContent = "Copiar Endereço";
        copyAddressBtn.classList.remove("copied");
      }, 2400);
    } catch {
      copyAddressBtn.textContent = "Shopping Mestre Álvaro, Piso L2";
    }
  });
}

// Reveal suave ao rolar a página
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealElements = document.querySelectorAll(".reveal");

if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
  revealElements.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
  );

  revealElements.forEach((el) => revealObserver.observe(el));
}

// Contadores sutis na Trust Bar
const counters = document.querySelectorAll(".counter[data-target]");

function animarContador(el) {
  const target = Number(el.dataset.target || 0);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";

  if (prefersReducedMotion || !target) {
    el.textContent = `${prefix}${target}${suffix}`;
    return;
  }

  const duration = 1100;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = `${prefix}${value}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(frame);
    }
  }

  requestAnimationFrame(frame);
}

if (counters.length) {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animarContador(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((c) => counterObserver.observe(c));
}

// Luz radial discreta nos cards ao passar o mouse
document.querySelectorAll(".spotlight-card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// Slider Interativo Antes & Depois
const baSlider = document.getElementById("ba-slider");
const baBefore = document.getElementById("ba-before");
const baRange = document.getElementById("ba-range");
const baLine = document.getElementById("ba-line");
const beforeImg = baBefore ? baBefore.querySelector("img") : null;
let userInteractedSlider = false;

function ajustarLarguraImagem() {
  if (baSlider && beforeImg) {
    beforeImg.style.width = `${baSlider.clientWidth}px`;
  }
}

function atualizarPosicaoSlider(val) {
  if (!baBefore || !baLine || !baRange) return;
  baBefore.style.width = `${val}%`;
  baLine.style.left = `${val}%`;
  baRange.value = String(val);
}

if (baSlider && baRange && baBefore && baLine) {
  window.addEventListener("resize", ajustarLarguraImagem);
  window.addEventListener("load", ajustarLarguraImagem);
  document.addEventListener("DOMContentLoaded", ajustarLarguraImagem);

  if (typeof ResizeObserver !== "undefined") {
    const resizeObserver = new ResizeObserver(ajustarLarguraImagem);
    resizeObserver.observe(baSlider);
  }

  baRange.addEventListener("input", (e) => {
    userInteractedSlider = true;
    atualizarPosicaoSlider(e.target.value);
  });

  if (!prefersReducedMotion && typeof IntersectionObserver !== "undefined") {
    const sliderObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !userInteractedSlider) {
            observer.unobserve(entry.target);
            const start = performance.now();
            const duration = 1400;

            function peek(now) {
              if (userInteractedSlider) return;
              const t = Math.min(1, (now - start) / duration);
              const offset = Math.sin(t * Math.PI * 2) * 11 * (1 - t * 0.25);
              atualizarPosicaoSlider((50 + offset).toFixed(2));
              if (t < 1) {
                requestAnimationFrame(peek);
              } else {
                atualizarPosicaoSlider(50);
              }
            }
            setTimeout(() => requestAnimationFrame(peek), 350);
          }
        });
      },
      { threshold: 0.45 }
    );
    sliderObserver.observe(baSlider);
  }
}

// Acordeão suave para FAQ
document.querySelectorAll(".faq-item").forEach((details) => {
  const summary = details.querySelector("summary");
  const answer = details.querySelector(".faq-answer");
  if (!summary || !answer || prefersReducedMotion) return;

  summary.addEventListener("click", (e) => {
    e.preventDefault();
    if (details.open) {
      const anim = answer.animate(
        [
          { opacity: 1, transform: "translateY(0)" },
          { opacity: 0, transform: "translateY(-4px)" }
        ],
        { duration: 180, easing: "ease-out" }
      );
      anim.onfinish = () => {
        details.open = false;
      };
    } else {
      details.open = true;
      answer.animate(
        [
          { opacity: 0, transform: "translateY(-6px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 240, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }
  });
});
