const listItem = document.querySelector(".listItem");
const addItem = listItem.querySelector(".addItem");
const addBtn = document.querySelector(".addBtn");
let textValue = document.querySelector(".inputValue");

console.log(listItem.innerHTML);

addBtn.addEventListener("click", (e) => {
  e.preventDefault();
  inputValue = textValue.value;
  if (inputValue === "") {
    alert("Please add some Task");
    return;
  } else {
    renderData(inputValue)
  }
});

textValue.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
    // console.log("hello");
  }
});

function saveData() {
  const tasks = [];
  const listitems = document.querySelectorAll(".mainListItem");

  listitems.forEach((listItem) => {
    const taskText = listItem.querySelector(".addedItem").innerText;
    // console.log(taskText);
    const isChecked =
      listItem.querySelector("#checkedItem").style.display === "initial";

    tasks.push({ text: taskText, checked: isChecked });
    console.log(tasks);
  });

  localStorage.setItem("data", JSON.stringify(tasks));
}
// saveData();

function displayData() {
  const data = JSON.parse(localStorage.getItem("data")) || [];
  data.forEach((data) => {
    renderData(data.text, data.checked);
  });
}

function renderData(inputtedValue, checked = false) {
  const newDiv = document.createElement("div");
    newDiv.classList.add("mainListItem");

    let data = `
                <div class="addItem">
              <img src="image/unchecked.png" alt="" class="uncheckedItem"
               style="display:${checked ? "none" : "initial"};"/>
              <img
                src="image/checked.png"
                alt=""
                class="uncheckedItem"
                id="checkedItem"
                style="display:${checked ? "initial" : "none"};"
              />
              <p class="addedItem" style="text-decoration:${
                checked ? "line-through" : "none"
              };" >${inputtedValue}</p>
            </div>
            <p class="deleteBtn">❌</p>
        `;

    newDiv.innerHTML = data;

    listItem.append(newDiv);
    

    const uncheckedItem = newDiv.querySelector(".uncheckedItem"); //image
    const checkedItem = newDiv.querySelector("#checkedItem"); //image
    const addedItem = newDiv.querySelector(".addedItem");
    const deleteBtn = newDiv.querySelector(".deleteBtn");

    uncheckedItem.addEventListener("click", () => {
      checkedItem.style.display = "initial";
      addedItem.style.textDecoration = "line-through";
      saveData();
    });

    checkedItem.addEventListener("click", () => {
      uncheckedItem.style.display = "initial";
      addedItem.style.textDecoration = "none";
      checkedItem.style.display = "none";
      saveData();
    });

    deleteBtn.addEventListener("click", () => {
      let response = confirm("are you sure you want to delete this item?");
      if (response) {
        newDiv.remove();
        saveData();
      }
    });

    // console.log(typeof(textValue));

    textValue.value = "";
}

displayData();
