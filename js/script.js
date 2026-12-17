const Top = document.querySelector(".material-icons-outlined")

Top.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});