
(function () {

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Ícones
  document.addEventListener("DOMContentLoaded", () => {
    if (window.lucide?.createIcons) window.lucide.createIcons();
  });

  // =========================
  // MENU MOBILE (100% estável)
  // =========================
  const header = document.querySelector(".header");
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-menu]");
  const label = document.querySelector("[data-toggle-label]");
  const closeBtn = document.querySelector("[data-menu-close]");

  function isMobile() {
    return window.matchMedia("(max-width: 980px)").matches;
  }

  function closeMenu() {
    if (!header || !toggle || !menu) return;
    header.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    if (label) label.textContent = "Abrir menu";
  }

  function openMenu() {
    if (!header || !toggle || !menu) return;
    header.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    if (label) label.textContent = "Fechar menu";
  }

  function toggleMenu() {
    if (!header) return;
    header.classList.contains("is-open") ? closeMenu() : openMenu();
  }

  if (header && toggle && menu) {
    // estado inicial
    closeMenu();

    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!isMobile()) return; // no desktop não abre menu flutuante
      toggleMenu();
    });

    // fecha ao clicar em qualquer link do menu (mobile)
    menu.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      closeMenu();
    });

    // botão fechar dentro do menu
    if (closeBtn) {
      closeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeMenu();
      });
    }

    // clicar fora fecha (mobile)
    document.addEventListener("click", (e) => {
      if (!isMobile()) return;
      if (!header.classList.contains("is-open")) return;
      const clickedInside = menu.contains(e.target) || toggle.contains(e.target);
      if (!clickedInside) closeMenu();
    });

    // ESC fecha
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    // se trocar para desktop, garante fechado
    window.addEventListener("resize", () => {
      if (!isMobile()) closeMenu();
    });
  }

  // =========================
  // FORM -> WHATSAPP
  // =========================
const sendBtn = document.querySelector("[data-send-whatsapp]");

if (sendBtn) {
  sendBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const form = sendBtn.closest("form");
    if (!form) return;

    const nome = form.querySelector('input[name="nome"]')?.value?.trim() || "";
    const contato = form.querySelector('input[name="contato"]')?.value?.trim() || "";
    const msg = form.querySelector('textarea[name="mensagem"]')?.value?.trim() || "";

    if (!nome || !contato || !msg) {
      alert("Preencha nome, contato e mensagem para enviar.");
      return;
    }

    const texto = `Olá, meu nome é ${nome}. Meu contato é ${contato}. ${msg}`;
    const wa = "5541997596312"; 
    const url = `https://wa.me/${wa}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  });
}
})();