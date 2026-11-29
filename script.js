const menuToggle = document.getElementById("menuToggle");
const dropdown = document.getElementById("dropdown");
const themeToggle = document.getElementById("themeToggle");

menuToggle.addEventListener("click", () => {
  const isOpen = dropdown.classList.toggle("open");

  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );
});

dropdown.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    dropdown.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme;
  const next = current === "light" ? "dark" : "light";

  document.documentElement.dataset.theme = next;

  themeToggle.textContent =
    next === "light" ? "Switch to Dark ☾" : "Switch to Light ☼";
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    dropdown.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
})