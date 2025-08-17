const answersBlock = document.querySelector(".answer-block");
const questionPart = document.querySelector(".question");
const nextQuiz = document.querySelector(".nextQuiz");
let randomQuestion = null;

let quizCategory = "programming";

function gettingQuestions() {
  const myQuestions = questions.find(
    (cat) => cat.category.toLowerCase() === quizCategory.toLowerCase()
  );
  const randomIndex = Math.floor(Math.random() * myQuestions.questions.length);
  randomQuestion = myQuestions.questions[randomIndex];
  console.log(randomQuestion.question);

  questionPart.textContent = randomQuestion.question;

  randomQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.classList.add("answers");
    button.textContent = option;
    button.style.fontWeight = "600";
    answersBlock.append(button);
    // Adding the event listener to each answer option
    // so that when the user clicks on it, it will call the handleAnswer function
    button.addEventListener("click", () => {
      handleAnswer(button, index);
      // console.log(button, index);
    });
  });
}

gettingQuestions();

nextQuiz.addEventListener("click", () => {
  answersBlock.innerHTML = ""; // Clear previous options
  gettingQuestions();
});

function handleAnswer(option, answerIndex) {
  const answer = randomQuestion.options[randomQuestion.correctAnswer];
  console.log("Selected answer:", answer);
  console.log(randomQuestion.correctAnswer);
  
  
  const isCorrect = randomQuestion.correctAnswer === answerIndex;
  option.classList.add(isCorrect ? "correct" : "incorrect");
  !isCorrect ? highlightCorrectAnswer() : null;
}

const highlightCorrectAnswer = () => {
  console.log("in the highlightCorrectAnswer function");
  
  const correctOption =
    answersBlock.querySelectorAll(".answers")[randomQuestion.correctAnswer];
  correctOption.classList.add("correct");
};
