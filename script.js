const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  if (!href) return;

  const cleanHref = href.split("#")[0] || "index.html";
  if (cleanHref === currentPage) {
    link.classList.add("active");
  }

  link.addEventListener("click", () => {
    if (window.innerWidth < 1024 && mobileMenu) {
      mobileMenu.classList.add("hidden");
    }
  });
});
