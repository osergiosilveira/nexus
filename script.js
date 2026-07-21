// ATENÇÃO: substitua pelo número real do Nexus, no formato internacional sem símbolos
// (ex.: 55 53 99999-9999 -> "5553999999999"). Usado no botão do rodapé e no envio do formulário.
const WHATSAPP_NUMBER = "SEU_NUMERO_AQUI";

document.getElementById("ano").textContent = new Date().getFullYear();

// Reveal on scroll (progressive enhancement: elements are visible by default
// in CSS; only add the hidden/animated state once JS is confirmed running)
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => {
  el.classList.add("reveal-init");
  revealObserver.observe(el);
});

// Sticky CTA bar: shows once the hero is scrolled past, hides again once the
// lead form (which already has its own CTA) enters view.
const stickybar = document.getElementById("stickybar");
const hero = document.getElementById("topo");
const formSection = document.getElementById("formulario");

if (stickybar && hero && formSection) {
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          stickybar.classList.add("is-visible");
        } else {
          stickybar.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0 }
  );
  heroObserver.observe(hero);

  const formObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          stickybar.classList.remove("is-visible");
        }
      });
    },
    { threshold: 0.2 }
  );
  formObserver.observe(formSection);
}

// Form handling
const form = document.getElementById("lead-form");
const errorEl = document.getElementById("form-error");

function onlyDigits(value) {
  return value.replace(/\D/g, "");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorEl.textContent = "";

  const nome = form.nome.value.trim();
  const empresa = form.empresa.value.trim();
  const whatsapp = form.whatsapp.value.trim();
  const cargo = form.cargo.value;
  const whatsappDigits = onlyDigits(whatsapp);

  if (!nome || !empresa || !whatsappDigits || !cargo) {
    errorEl.textContent = "Preencha todos os campos para continuar.";
    return;
  }

  if (whatsappDigits.length < 10) {
    errorEl.textContent = "Informe um número de WhatsApp válido, com DDD.";
    return;
  }

  const message = [
    "Olá! Quero conhecer o Nexus.",
    `Nome: ${nome}`,
    `Empresa: ${empresa}`,
    `Cargo: ${cargo}`,
    `WhatsApp: ${whatsapp}`,
  ].join("\n");

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  form.reset();
});
