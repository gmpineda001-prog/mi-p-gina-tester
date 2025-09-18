const imagenes = document.querySelectorAll(".imagen");

imagenes.forEach(img => {
  img.addEventListener("click", () => {
    img.classList.toggle("grande");
  });
});
