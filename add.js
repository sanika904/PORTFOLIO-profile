const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});


const modeBtn = document.querySelector(".mode");
let isLight = false;

modeBtn.addEventListener("click", () => {
  isLight = !isLight;
  modeBtn.textContent = isLight ? "🌙" : "☀️";
});


document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.style.transform = "scale(0.95)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 150);
  });
});


window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});