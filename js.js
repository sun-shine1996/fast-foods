document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn");
  const modal = document.getElementById("modal");
  const modalText = document.getElementById("modalText");
  const closeBtn = document.getElementById("closeBtn");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      let info = btn.getAttribute("data-info");
      modalText.textContent = info;
      modal.style.display = "flex"; 
    });
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
