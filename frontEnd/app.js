const API_URL = "http://localhost:3000"; // seu backend

document.addEventListener("DOMContentLoaded", () => {

  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "index.html";
    return;
  }

  // Exemplo de chamada protegida
  const output = document.getElementById("output");
  output.innerText = "Token JWT:\n" + token;

  // Logout
  document.getElementById("btnLogout").addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "index.html";
  });
});