const emailDialog = document.getElementById("emailDialog");
const openContactsEmail = document.getElementById("openContactsEmail");
const closeEmailBtn = document.getElementById("closeEmailBtn");
const form = document.getElementById("actualForm");

function showPage() {
  document.body.classList.add("page-loaded");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", showPage);
} else {
  showPage();
}
window.addEventListener("load", showPage);

function fitPreviewIframes() {
  document.querySelectorAll(".card-preview").forEach((preview) => {
    const iframe = preview.querySelector("iframe");
    if (!iframe) return;
    const w = preview.clientWidth;
    if (!w) return;
    const scale = w / 1000;
    iframe.style.setProperty("--preview-scale", scale.toFixed(4));
  });
}

if ("ResizeObserver" in window) {
  const ro = new ResizeObserver(fitPreviewIframes);
  document.querySelectorAll(".card-preview").forEach((p) => ro.observe(p));
} else {
  window.addEventListener("resize", fitPreviewIframes);
  window.addEventListener("orientationchange", fitPreviewIframes);
}

window.addEventListener("load", fitPreviewIframes);
window.addEventListener("resize", fitPreviewIframes);
window.addEventListener("orientationchange", fitPreviewIframes);
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", fitPreviewIframes);
} else {
  fitPreviewIframes();
}

if (openContactsEmail) {
  openContactsEmail.addEventListener("click", (e) => {
    e.preventDefault();
    emailDialog.showModal();
  });
}

if (closeEmailBtn) {
  closeEmailBtn.addEventListener("click", () => {
    emailDialog.close();
  });
}

if (emailDialog) {
  emailDialog.addEventListener("click", (e) => {
    const rect = emailDialog.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      emailDialog.close();
    }
  });
}

document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http")) return;
    e.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = href;
    }, 500);
  });
});

/* Отправка формы через Formspree */
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector(".submit-btn");
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = "Отправка...";
    submitBtn.disabled = true;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.innerHTML =
          '<p style="text-align:center; font-size: 18px; color: #4ade80; padding: 20px 0;">Спасибо! Письмо отправлено. Я свяжусь с вами в ближайшее время.</p>';
        setTimeout(() => {
          emailDialog.close();
          setTimeout(() => {
            location.reload();
          }, 500);
        }, 2000);
      } else {
        throw new Error("Ошибка сервера");
      }
    } catch (error) {
      alert("Произошла ошибка при отправке. Пожалуйста, попробуйте позже.");
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}
