const answerOptions = document.querySelector(".answers-section");
const nextQuestionBtn = document.querySelector(".next-quiz-btn");
const questionStatus = document.querySelector(".question-status");
const timerDisplay = document.querySelector(".time-duration");
const resultsContainer = document.querySelector(".quiz-completion-section");
const quizContainer = document.querySelector(".quiz-container");
const quizConfigurationContainer = document.querySelector(".main-page");

const resultText = document.querySelector(".resultText");

let currentQuestion = null;
let quizCategory = "entertainment"; // Default category
let numberOfQuestion = 5;
let check_circle = `<img src="images/svg-icons/check-circle.svg" style="width: 18px;" class="animated-icon">`;
let circle_xmark = `<img src="images/svg-icons/x-circle.svg" style="width: 18px;" class="animated-icon">`;
let questionIndexHistory = [];
const Quiz_TIME_LIMIT = 15;
let currentTime = Quiz_TIME_LIMIT;
let timer = null;
let correctAnswerCounter = 0;

//
//
// script starts here
//
//
// clear and reset the timer
const resetTimer = () => {
  clearInterval(timer); // 🔴 Stops the previous timer
  currentTime = Quiz_TIME_LIMIT;
  timerDisplay.textContent = `${currentTime}s`;
};

// Initialize and start the timer for the current question
function startTimer() {
  timer = setInterval(() => {
    currentTime--;
    timerDisplay.textContent = `${currentTime}s`;
    if (currentTime <= 0) {
      highlightCorrectAnswer(); // Highlight the correct answer if time runs out
      nextQuestionBtn.style.visibility = "visible";
      answerOptions
        .querySelectorAll(".answers")
        .forEach((option) => (option.style.pointerEvents = "none"));
      clearInterval(timer);
    }
  }, 1000);
}

//
//
// *****************  getRandomQuestion() function *******************
const getRandomQuestion = () => {
  const categoryQuestions =
    questions.find(
      (cat) => cat.category.toLowerCase() === quizCategory.toLowerCase()
    ).questions || [];

  // returns the first item of the array
  //also remember filter which returns all the items syntax is all the same.

  if (
    questionIndexHistory.length >=
    Math.min(categoryQuestions.length, numberOfQuestion)
  ) {
    return displayresultContainer();
  }

  // filter out already asked questions and choose a random one
  const availableQuestions = categoryQuestions.filter(
    (_, index) => !questionIndexHistory.includes(index)
  );
  // (_, index) uses _ to ignore the actual question item, and only use the index.
  // _ is a throwaway variable — meaning “I don't need this value.”
  //  _ is a convention for unused variables (can be any name).
  // You can’t skip the first argument if you want to access the second (index).
  // So: don’t omit _ if you're accessing the index.

  const randomQuestions =
    availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
  questionIndexHistory.push(categoryQuestions.indexOf(randomQuestions));
  // Add the index of the selected question to the history
  // This ensures that the same question won't be selected again.

  return randomQuestions;
};

//
//
//
// * Render the current question and its option choices*******************************
const renderQuestion = () => {
  currentQuestion = getRandomQuestion();
  if (!currentQuestion) return;

  resetTimer();
  startTimer();
  // Update the UI
  document.querySelector(".question-part").textContent =
    currentQuestion.question;

  answerOptions.innerHTML = ""; // Clear previous options
  nextQuestionBtn.style.visibility = "hidden";
  questionStatus.innerHTML = `<strong>${questionIndexHistory.length}</strong> of <strong>${numberOfQuestion}</strong> Questions`;

  currentQuestion.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.classList.add("answers");
    button.textContent = option;
    answerOptions.append(button); // Append the button to the answer options section ...adds to Dom

    // Adding the event listener to each answer option
    // so that when the user clicks on it, it will call the handleAnswer function
    button.addEventListener("click", () => {
      handleAnswer(button, index);
      nextQuestionBtn.style.visibility = "visible";
    });
  });
};
renderQuestion();

// Adding the event listener to the next question btn
nextQuestionBtn.addEventListener("click", renderQuestion);

//
//
// adding the function to handle answers section
const handleAnswer = (option, answerIndex) => {
  clearInterval(timer);
  const isCorrect = currentQuestion.correctAnswer === answerIndex;
  option.classList.add(isCorrect ? "correct" : "incorrect"); // adds the class to the option based on correctness
  !isCorrect ? highlightCorrectAnswer() : correctAnswerCounter++; // call the highlightCorrectAnswer function if the answer is incorrect

  // insert icon based on correctness
  const iconHtml = `${isCorrect ? check_circle : circle_xmark}`;
  option.insertAdjacentHTML("beforeend", iconHtml);

  // disable all answer options after one option is selected
  answerOptions
    .querySelectorAll(".answers")
    .forEach((option) => (option.style.pointerEvents = "none"));
};

// Highligh the correctAnswer option  and add an icon
const highlightCorrectAnswer = () => {
  const correctOption =
    answerOptions.querySelectorAll(".answers")[currentQuestion.correctAnswer];
  correctOption.classList.add("correct");
  const iconHtml = check_circle;
  correctOption.insertAdjacentHTML("beforeend", iconHtml);
};
//
//
// Display the quiz results and hide the quiz container
const displayresultContainer = () => {
  quizContainer.style.display = "none";
  resultsContainer.style.display = "initial";
  const resultTextData = `You answered <strong>${correctAnswerCounter}</strong> out of <strong>${numberOfQuestion}</strong> questions
          correctly. Great Effort!`;

  resultText.innerHTML = resultTextData;
};
//
//
//
const resetQuiz = () => {
  resetTimer();
  correctAnswerCounter = 0;
  questionIndexHistory = 0;
  quizConfigurationContainer.style.display = "initial";
  resultsContainer.style.display = "none";
};
//
//start the quiz and render the random question
const startQuiz = () => {
  quizConfigurationContainer.style.display = "none";
  quizContainer.style.display = "initial";

  // update the quiz category  and number of questions
  quizCategory = quizConfigurationContainer.querySelector(
    ".category-btns.active"
  ).textContent; // Default category
  numberOfQuestion = parseInt(
    quizConfigurationContainer.querySelector(".total-questions.active")
      .textContent
  );
  renderQuestion();
};
//
//
document.querySelector(".try-again").addEventListener("click", resetQuiz);
document.querySelector(".start-quiz").addEventListener("click", startQuiz);
//
//
//Hightlight the selected option
document
  .querySelectorAll(".category-btns, .total-questions")
  .forEach((option) => {
    option.addEventListener("click", () => {
      option.parentNode.querySelector(".active").classList.remove("active");
      option.classList.add("active");
    });
  });
