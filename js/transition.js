document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn");
  if (!btn) return;

  let bursted = false;

  btn.addEventListener("click", () => {
    if (bursted) return;
    bursted = true;

    document.body.classList.add("is-bursting");

    setTimeout(() => {
      requestAnimationFrame(() => {
        window.location.href = "../html/main.html";
      });
    }, 900);
  });
});
