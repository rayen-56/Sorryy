
// Floating hearts animation
const heartsLayer = document.querySelector(".hearts-layer");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function createHeart() {
  if (reduceMotion || !heartsLayer) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 17}px`;
  heart.style.animationDuration = `${9 + Math.random() * 8}s`;

  heartsLayer.appendChild(heart);

  heart.addEventListener("animationend", () => {
    heart.remove();
  }, { once: true });
}

if (!reduceMotion) {
  createHeart();
  window.setInterval(createHeart, 1100);
}

// Reveal the final romantic message
const revealButton = document.getElementById("revealButton");
const finalMessage = document.getElementById("finalMessage");

revealButton.addEventListener("click", () => {
  const opening = finalMessage.hidden;

  finalMessage.hidden = !opening;

  revealButton.textContent = opening
    ? "Close this message"
    : "A little more from my heart";

  if (opening) {
    finalMessage.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }
});
