const checkerButton = document.getElementById("checkerButton");

checkerButton.addEventListener("click", () => {
  document.body.classList.toggle("checker");

  if (document.body.classList.contains("checker")) {
    checkerButton.textContent = "Checker ON";
  } else {
    checkerButton.textContent = "Checker OFF";
  }
});
