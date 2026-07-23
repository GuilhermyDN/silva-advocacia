// Menu mobile
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const aberto = nav.classList.toggle("aberto");
  menuToggle.classList.toggle("aberto", aberto);
  menuToggle.setAttribute("aria-expanded", String(aberto));
});

// Fecha o menu ao clicar em um link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("aberto");
    menuToggle.classList.remove("aberto");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Fallback visual para fotos da equipe que não carregarem
document.querySelectorAll(".membro img").forEach((img) => {
  img.addEventListener("error", () => {
    img.closest(".membro").classList.add("img-fallback");
    img.remove();
  });
});

// Ano atual no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
