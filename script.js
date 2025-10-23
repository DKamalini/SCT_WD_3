const quizData = [
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    correct: 1
  },
  {
    question: "What is the capital city of Japan?",
    options: ["Beijing", "Seoul", "Tokyo", "Bangkok"],
    correct: 2
  },
  {
    question: "Who invented the light bulb?",
    options: ["Isaac Newton", "Nikola Tesla", "Thomas Edison", "Albert Einstein"],
    correct: 2
  },
  {
    question: "Which data type is NOT primitive in JavaScript?",
    options: ["Number", "String", "Object", "Boolean"],
    correct: 2
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    correct: 1
  },
];

let currentQuestion = 0;
let score = 0;
const startScreen = document.getElementById("start-screen");
const startBtn = document.getElementById("start-btn");
const quizSection = document.getElementById("quiz-section");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
  startScreen.classList.add("hide");
  quizSection.classList.remove("hide");
  loadQuestion();
}

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt, index) => {
    const div = document.createElement("div");
    div.classList.add("option");
    div.textContent = opt;
    div.onclick = () => selectOption(index);
    optionsEl.appendChild(div);
  });
}

function selectOption(selectedIndex) {
  const correctIndex = quizData[currentQuestion].correct;
  const options = document.querySelectorAll(".option");
  options.forEach((opt, index) => {
    opt.style.pointerEvents = "none";
    if (index === correctIndex) opt.style.background = "#22c55e";
    else if (index === selectedIndex) opt.style.background = "#ef4444";
  });
  if (selectedIndex === correctIndex) score++;
}

nextBtn.onclick = () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  quizSection.classList.add("hide");
  resultEl.classList.remove("hide");
  scoreEl.textContent = `${score} / ${quizData.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  resultEl.classList.add("hide");
  startScreen.classList.remove("hide");
}
