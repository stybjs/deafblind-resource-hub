const modal = document.getElementById("customModal");
document.getElementById("customizeBtn").onclick = () => modal.style.display = "block";
document.getElementById("closeModal").onclick = () => modal.style.display = "none";

document.getElementById("textSize").oninput = e => {
  document.body.style.fontSize = e.target.value + "px";
};

document.getElementById("bgColor").oninput = e => {
  document.body.style.backgroundColor = e.target.value;
};

document.getElementById("textColor").oninput = e => {
  document.body.style.color = e.target.value;
};
