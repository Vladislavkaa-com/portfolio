document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    document.querySelectorAll(".bubble-img").forEach((el) => {
      el.style.animationPlayState = "paused";
    });

    document.body.classList.add("is-bursting");

    setTimeout(() => {
      const wrapper = document.querySelector(".page-wrapper");
      if (wrapper) {
        wrapper.style.visibility = "hidden";
        wrapper.style.pointerEvents = "none";
      }
      window.location.href = "../html/main.html";
    }, 900);
  });
});
