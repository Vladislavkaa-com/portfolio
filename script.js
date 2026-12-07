const dialog = document.getElementById("contactDialog");
const openBtn = document.getElementById("openFormBtn");
const closeBtn = document.getElementById("closeFormBtn");
const form = document.getElementById("actualForm");

// Открыть форму
openBtn.addEventListener("click", () => {
  dialog.showModal();
});

// Закрыть по крестику
closeBtn.addEventListener("click", () => {
  dialog.close();
});

// Закрыть при клике на темный фон (вне окна)
dialog.addEventListener("click", (e) => {
  const dialogDimensions = dialog.getBoundingClientRect();
  if (
    e.clientX < dialogDimensions.left ||
    e.clientX > dialogDimensions.right ||
    e.clientY < dialogDimensions.top ||
    e.clientY > dialogDimensions.bottom
  ) {
    dialog.close();
  }
});

// Показать сообщение об успехе после отправки (без перезагрузки страницы)
form.addEventListener("submit", async (e) => {
  e.preventDefault(); // Отмена стандартной перезагрузки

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
        dialog.close();
        setTimeout(() => {
          form.innerHTML = originalHTML;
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

document.addEventListener("DOMContentLoaded", function () {
  const menu = document.querySelector(".mobile-menu");

  if (menu) {
    document.addEventListener("click", function (event) {
      if (menu.hasAttribute("open") && !menu.contains(event.target)) {
        menu.removeAttribute("open");
      }
    });
  }
});
