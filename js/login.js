document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim().toLowerCase();
  const password = document.getElementById("password").value.trim().toLowerCase();
  const error = document.getElementById("error");

  if (username === "karine" && password === "hello kitty") {
    window.location.href = "envelope.html";
  } else {
    error.textContent = "Oops! Nome ou senha errados 😿";
    error.classList.add("show");
  }
});
