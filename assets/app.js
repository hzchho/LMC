document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (menuButton && links) {
    menuButton.addEventListener("click", () => {
      const opened = links.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
    });
  }
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
