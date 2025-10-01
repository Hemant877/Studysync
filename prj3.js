const loader = document.getElementById("loader-wrapper");
const welcome = document.getElementById("welcome-text");
const site = document.getElementById("main-site");

const loaderStart = Date.now();
const minTime = 2000; // 1 sec

window.addEventListener("load", function () {
  const now = Date.now();
  const elapsed = now - loaderStart;
  const delay = Math.max(minTime - elapsed, 0);

  setTimeout(() => {
    loader.style.display = "none";
    showWelcomeText("Welcome To Studysync...");
  }, delay);
});

function showWelcomeText(text) {
  welcome.innerHTML = ""; // Clear old text
  welcome.style.display = "flex";

  [...text].forEach((char, i) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char; // Non-breaking space
    span.style.opacity = 0;
    span.style.transition = "opacity 0.3s ease";
    span.style.animation = "fadeIn 0.5s forwards";
    span.style.animationDelay = `${i * 0.1}s`;
    welcome.appendChild(span);
  });

  // After text is fully shown, wait then show site
  const totalDuration = text.length * 100 + 200; // extra 2s buffer
  setTimeout(() => {
    welcome.style.display = "none";
    site.style.display = "block";
    document.body.style.overflow = "auto"; // Enable scrolling after animation
  }, totalDuration);
}
