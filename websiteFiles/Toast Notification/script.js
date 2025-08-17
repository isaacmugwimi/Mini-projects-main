let toastBox = document.querySelector("#toast-box");
let toastBtns = document.querySelectorAll(".toast-buttons");

toastBtns.forEach((button) => {
  button.addEventListener("click", () => {
    showToast(button.id);
  });
});

let successMsg = `<img src="check-circle.svg" width="24px" alt=""> Successfully submitted`;
let errorMsg = ` <img src="x-circle.svg" width="24px" alt=""> Please fix the error!`;
let invalidMsg = `<img src="alert-circle.svg" width="24px" alt=""> Invalid input! check again`;

function showToast(buttonId) {
  let toast = document.createElement("div");
  toast.classList.add("toast");
  if (buttonId === "btn1") {
    toast.innerHTML = successMsg;
  }
  if (buttonId === "btn2") {
    toast.innerHTML = errorMsg;
  }
  if (buttonId === "btn3") {
    toast.innerHTML = invalidMsg;
  }
  toastBox.append(toast);
  setTimeout(() => {
    toast.remove();
  }, 4000);
}
