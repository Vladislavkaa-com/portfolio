document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn");
  if (!btn) return;

  const TARGET_URL = "../html/main.html";
  let bursted = false;

  btn.addEventListener("click", () => {
    if (bursted) return;
    bursted = true;

    document.body.classList.add("is-bursting");

    setTimeout(() => {
      window.location.replace(TARGET_URL);
    }, 900);
  });
});
