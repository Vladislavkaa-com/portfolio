const contactDialog = document.getElementById("contactDialog");
const emailDialog = document.getElementById("emailDialog");
const openContactsBtn = document.getElementById("openContacts");
const openContactsArrow = document.getElementById("openContactsBtn");
const closeContactsBtn = document.getElementById("closeFormBtn");
const openEmailBtn = document.getElementById("openEmailForm");
const closeEmailBtn = document.getElementById("closeEmailBtn");
const backToContactsBtn = document.getElementById("backToContacts");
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

// Открыть первое окно (контакты) — по заголовку
if (openContactsBtn) {
  openContactsBtn.addEventListener("click", (e) => {
    e.preventDefault();
    contactDialog.showModal();
  });
}

// Открыть первое окно — по стрелке в карточке
if (openContactsArrow) {
  openContactsArrow.addEventListener("click", (e) => {
    e.preventDefault();
    contactDialog.showModal();
  });
}

// Закрыть первое окно по крестику
if (closeContactsBtn) {
  closeContactsBtn.addEventListener("click", () => {
    contactDialog.close();
  });
}

// Закрыть первое окно при клике по фону
if (contactDialog) {
  contactDialog.addEventListener("click", (e) => {
    const rect = contactDialog.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      contactDialog.close();
    }
  });
}

// Открыть второе окно (форма) по клику на Email
if (openEmailBtn) {
  openEmailBtn.addEventListener("click", () => {
    contactDialog.close();
    emailDialog.showModal();
  });
}

// Закрыть второе окно по крестику
if (closeEmailBtn) {
  closeEmailBtn.addEventListener("click", () => {
    emailDialog.close();
  });
}

// Закрыть второе окно при клике по фону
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

// Плавный возврат к первому окну
if (backToContactsBtn) {
  backToContactsBtn.addEventListener("click", () => {
    emailDialog.classList.add("is-closing");
    setTimeout(() => {
      emailDialog.close();
      emailDialog.classList.remove("is-closing");
      contactDialog.showModal();
    }, 250);
  });
}

// Плавный уход при клике по ссылке
document.querySelectorAll("a[href]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("http")) return;
    if (link.id === "openContacts" || link.id === "openContactsBtn") return;
    e.preventDefault();
    document.body.classList.add("page-leaving");
    setTimeout(() => {
      window.location.href = href;
    }, 500);
  });
});

// Отправка формы через Formspree + валидация
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Honeypot: если скрытое поле заполнено — это бот
    const gotcha = form.querySelector('input[name="_gotcha"]');
    if (gotcha && gotcha.value.trim() !== "") {
      return;
    }

    // Дополнительная проверка (страховка, если браузер пропустил)
    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const message = form.querySelector("#message").value.trim();

    if (name.length < 2) {
      alert("Пожалуйста, укажите имя (минимум 2 символа).");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Пожалуйста, укажите корректный email.");
      return;
    }

    if (message.length < 10) {
      alert("Опишите задачу подробнее (минимум 10 символов).");
      return;
    }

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
