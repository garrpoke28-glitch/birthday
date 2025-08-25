const gift = document.getElementById("gift");
const message = document.getElementById("message");

let opened = false;

gift.addEventListener("click", () => {
  if (!opened) {
    message.style.opacity = "1";
    message.style.transform = "translateY(0)";
    launchConfetti();
    opened = true;
  }
});

// Confetti effect 🎉
function launchConfetti() {
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    confetti.innerHTML = "🎉";
    confetti.classList.add("confetti");
    document.body.appendChild(confetti);

    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-50px";
    confetti.style.fontSize = Math.random() * 20 + 20 + "px";
    confetti.style.position = "fixed";
    confetti.style.animation = `fallConfetti ${Math.random() * 3 + 2}s linear forwards`;

    setTimeout(() => confetti.remove(), 5000);
  }
}

// Animasi jatuh confetti
const style = document.createElement("style");
style.innerHTML = `
@keyframes fallConfetti {
  0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
  100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
}
`;
document.head.appendChild(style);