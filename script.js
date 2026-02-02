function yesClick() {
  window.open("https://www.instagram.com/itz._vansh.99/", "_blank");
}

function moveNo() {
  const noBtn = document.querySelector(".no");

  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}
