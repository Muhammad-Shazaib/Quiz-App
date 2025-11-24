const questions = [
  {
    question: "What is the national animal of Pakistan?",
    answers: [
      { text: "Markhor", correct: true },
      { text: "Snow Leopard", correct: false },
      { text: "Chinkara", correct: false },
      { text: "Black Bear", correct: false },
    ],
  },

  {
    question: "Which is the largest province of Pakistan by area?",
    answers: [
      { text: "Balochistan", correct: true },
      { text: "Punjab", correct: false },
      { text: "Sindh", correct: false },
      { text: "KPK", correct: false },
    ],
  },

  {
    question: "What is the national flower of Pakistan?",
    answers: [
      { text: "Jasmine", correct: true },
      { text: "Tulip", correct: false },
      { text: "Rose", correct: false },
      { text: "Sunflower", correct: false },
    ],
  },

  {
    question: "What is the national game of Pakistan?",
    answers: [
      { text: "Hockey", correct: true },
      { text: "Cricket", correct: false },
      { text: "Football", correct: false },
      { text: "Kabaddi", correct: false },
    ],
  },

  {
    question: "Which is the highest mountain peak in Pakistan?",
    answers: [
      { text: "K2", correct: true },
      { text: "Nanga Parbat", correct: false },
      { text: "Broad Peak", correct: false },
      { text: "Gasherbrum I", correct: false },
    ],
  },

  {
    question: "When is the birthday of Quaid-e-Azam Muhammad Ali Jinnah?",
    answers: [
      { text: "25 December", correct: true },
      { text: "14 August", correct: false },
      { text: "11 September", correct: false },
      { text: "23 March", correct: false },
    ],
  },

  {
    question: "Who is the national poet of Pakistan?",
    answers: [
      { text: "Allama Iqbal", correct: true },
      { text: "Faiz Ahmed Faiz", correct: false },
      { text: "Mirza Ghalib", correct: false },
      { text: "Ahmed Faraz", correct: false },
    ],
  },

  {
    question: "In which year was the Pakistan Resolution passed?",
    answers: [
      { text: "1940", correct: true },
      { text: "1947", correct: false },
      { text: "1930", correct: false },
      { text: "1956", correct: false },
    ],
  },

  {
    question: "What is the currency of Pakistan?",
    answers: [
      { text: "Pakistani Rupee", correct: true },
      { text: "Dinar", correct: false },
      { text: "Dirham", correct: false },
      { text: "Taka", correct: false },
    ],
  },

  {
    question: "Which is the largest city of Pakistan by population?",
    answers: [
      { text: "Karachi", correct: true },
      { text: "Lahore", correct: false },
      { text: "Faisalabad", correct: false },
      { text: "Rawalpindi", correct: false },
    ],
  },

  {
    question: "What is the national language of Pakistan?",
    answers: [
      { text: "Urdu", correct: true },
      { text: "Punjabi", correct: false },
      { text: "Sindhi", correct: false },
      { text: "Pashto", correct: false },
    ],
  },

  {
    question: "From which region does the Indus River enter Pakistan?",
    answers: [
      { text: "Gilgit-Baltistan", correct: true },
      { text: "Punjab", correct: false },
      { text: "Sindh", correct: false },
      { text: "Balochistan", correct: false },
    ],
  },
];

const questionElement = document.getElementsByClassName("question")[0];
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}


function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}
nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length ) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
