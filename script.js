const openButton = document.getElementById("openMailbox");
const overlay = document.getElementById("letterOverlay");
const closeButton = document.getElementById("closeLetter");

function openLetter() {
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeButton.focus();
}
function closeLetter() {
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  openButton.focus();
}
openButton.addEventListener("click", openLetter);
closeButton.addEventListener("click", closeLetter);
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeLetter();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && overlay.classList.contains("show")) closeLetter();
});
