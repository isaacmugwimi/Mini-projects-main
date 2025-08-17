const calculator = document.querySelector(".calculator");
const age_field = document.getElementById("age");
let ageStatement = null;
calculator.addEventListener("click", () => {
  calculateDate();
});

age_field.max = new Date().toISOString().split("T")[0];

const calculateDate = () => {
  if (age_field.value === "") {
    alert("please select a date");
  } else {
    let birthDate = new Date(age_field.value);
    let today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();
    console.log(years, months, days);
    displayingAge(years, months, days);
    // ageStatement.innerHTML = "";
  }
};

const displayingAge = (years, months, days) => {
  const mainDiv = document.querySelector(".main-section");
  ageStatement = document.createElement("p");
  ageStatement.classList.add("age-paragraph")
  ageStatement.textContent = `you are ${years} years, ${months} months and ${days} days old`;
  mainDiv.append(ageStatement);
};
