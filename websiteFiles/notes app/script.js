const noteContainer = document.querySelector(".notes-container");
const addNotesBtn = document.querySelector(".create-notes-Button");
let inputBox = null;

const displayNotes = () => {
  noteContainer.innerHTML = localStorage.getItem("notes") || [];
};
displayNotes();

const updateStorage = () => {
  localStorage.setItem("notes", noteContainer.innerHTML);
};

addNotesBtn.addEventListener("click", () => {
  //   let data = `<p contenteditable="true" class="input-box">
  //           <img src="images/delete.png" alt="" />
  //         </p`;
  //   noteContainer.innerHTML = data;

  inputBox = document.createElement("p");
  let img = document.createElement("img");
  inputBox.className = "input-box";
  inputBox.setAttribute("contenteditable", "true");
  // inputBox.style.letterSpacing="5px"
  img.src = "images/delete.png";
  // img.classList.add('')
  // img.setAttribute("contenteditable", "false");
  noteContainer.appendChild(inputBox).appendChild(img);
});

noteContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "IMG") {
    // console.log(inputBox.textContent);
    e.target.parentElement.remove();
    updateStorage();
  } else if (e.target.tagName === "P") {
    notes = document.querySelectorAll(".input-box");
    notes.forEach((notess) => {
      notess.onkeyup = function () {
        updateStorage();
      };
    });
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    document.execCommand("insertLineBreak");
  }
});
