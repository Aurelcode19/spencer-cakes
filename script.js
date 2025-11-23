document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      nav.classList.toggle("active");
    });

    document.addEventListener("click", (e) => {
      if (
        !nav.contains(e.target) &&
        !menuToggle.contains(e.target) &&
        nav.classList.contains("active")
      ) {
        menuToggle.classList.remove("active");
        nav.classList.remove("active");
      }
    });
  }
});
