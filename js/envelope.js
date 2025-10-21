document.addEventListener("DOMContentLoaded", () => {
  const envelope = document.getElementById("envelope");
  const heartsContainer = document.querySelector(".hearts");

  envelope.addEventListener("click", () => {
    envelope.classList.toggle("open");

    // Criar corações fofos flutuando
    for (let i = 0; i < 12; i++) {
      const heart = document.createElement("span");
      heart.classList.add("heart");
      heart.innerHTML = "💖";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.animationDelay = Math.random() * 1.5 + "s";
      heartsContainer.appendChild(heart);
      setTimeout(() => heart.remove(), 4000);
    }
  });
});

