const passwordBox = document.querySelector("#password");
const length = 12;
const button = document.querySelector(".passwordbtn");
const reset = document.querySelector(".reset");
const copy = document.querySelector(".copy");

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+{}:|?< >,./';][~";
const allChars = upperCase + lowerCase + numbers + symbols;

function createPassword() {
  let password = "";

  while (length > password.length) {
    password = password + allChars[Math.floor(Math.random() * allChars.length)];
  }
  //   console.log(password);
  passwordBox.value = password;
}
passwordBox.style.fontWeight = "bold";

button.addEventListener("click", () => {
  createPassword();
});

reset.addEventListener("click", () => {
  passwordBox.value = "";
});

copy.addEventListener("click", () => {
  passwordBox.select();
  document.execCommand("copy");
});




