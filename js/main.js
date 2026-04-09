window.onload = () => {
  document.querySelectorAll(".card").forEach((card) => {
    card.classList.add("animate");
  });
};

const modal = document.querySelector(".modal");
const addBtns = document.querySelectorAll(".card .add-btn");
const cancelBtn = document.querySelector(".modal .cancel-btn");
const fileInput = document.getElementById("file-input");

addBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modal.classList.add("show");
  });
});

cancelBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});
window.addEventListener("click", (event) => {
  if (event.target == modal) {
    modal.classList.remove("show");
  }
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  const maxFileSize = document
    .querySelector(".modal-content .file .progress .progress-bar")
    .getAttribute("data-max");

  if (file.size > maxFileSize * 1024 * 1024) {
    alert("File size exceeds 25MB. Please select a smaller file.");
    file.value = "";
    return;
  }

  getFileInfo(file, maxFileSize);

  document.querySelector(".modal-content .file").style.display = "block";
});

function getFileInfo(file, maxSize = 25) {
  const progressBarElem = document.querySelector(
    ".modal-content .file .progress .progress-bar",
  );

  const fileName = file.name.split(".")[0];
  const fileType = file.name.split(".").pop().toUpperCase();

  const fileSize = (file.size / 1024 / 1024).toFixed(1);

  const progress = (fileSize / maxSize) * 100 + "%";

  if (file) {
    const fileNameElem = document.querySelector(
      ".modal-content .file .info .file-name",
    );
    const fileSizeElem = document.querySelector(
      ".modal-content .file .info .size",
    );
    const fileTypeElem = document.querySelector(
      ".modal-content .file .info .type",
    );

    fileNameElem.textContent = fileName;
    fileTypeElem.textContent = `${fileType} |`;
    fileSizeElem.textContent = `${fileSize} MB`;
  }

  progressBarElem.style.width = progress;
  document
    .querySelector(".modal-content .file .progress")
    .setAttribute("data-progress", parseInt(progress) + "%");
}
