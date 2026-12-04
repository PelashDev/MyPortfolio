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

.hero {
  min-height: 100vh;
  background: url("IMAGE/bg.jpg") center / cover no-repeat;

  /* Center .card in the middle of the background */
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  /* Anchor for the text inside .card */
  position: relative;
  width: 320px;
  height: 220px;
}

.card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.card-text {
  /* Center text on top of the image inside .card */
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: bold;
  text-align: center;
}