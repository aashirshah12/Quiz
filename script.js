const questions = [
  {
    q: "What is the capital of Pakistan?",
    options: ["Lahore", "Karachi", "Islamabad", "Peshawar"],
    answer: 2
  },
  {
    q: "In what year did the Great October Socialist Revolution take place?",
    options: ["1917", "1923", "1914", "1920"],
    answer: 0
  },
  {
    q: "What is the largest lake in the world?",
    options: ["Caspian Sea", "Baikal", "Lake Superior", "Ontario"],
    answer: 0
  },
  {
    q: "Which planet in the solar system is known as the “Red Planet”?",
    options: ["Venus", "Earth", "Mars", "Jupiter"],
    answer: 2
  },
  {
    q: "Who wrote the novel “War and Peace”?",
    options: ["Anton Chekhov", "Fyodor Dostoevsky", "Leo Tolstoy", "Ivan Turgenev"],
    answer: 2
  },
  {
    q: "What is the capital of Japan?",
    options: ["Beijing", "Tokyo", "Seoul", "Bangkok"],
    answer: 1
  },
  {
    q: "Which river is the longest in the world?",
    options: ["Amazon", "Mississippi", "Nile", "Yangtze"],
    answer: 2
  },
  {
    q: "What gas is used to extinguish fires?",
    options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
    answer: 2
  },
  {
    q: "What animal is the national symbol of Australia?",
    options: ["Kangaroo", "Koala", "Emu", "Crocodile"],
    answer: 0
  },
  {
    q: "Which of the following planets is not a gas giant?",
    options: ["Mars", "Jupiter", "Saturn", "Uranus"],
    answer: 0
  }
];

let current = 0;
let score = 0;
let answered = Array(questions.length).fill(false);

const qText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progress = document.getElementById('progress');
const scoreBox = document.getElementById('score');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const resultBox = document.getElementById('result-box');
const resultScore = document.getElementById('result-score');
const restartBtn = document.getElementById('restart-btn');

function loadQuestion(index) {
  resultBox.style.display = 'none';
  const item = questions[index];
  qText.textContent = item.q;
  optionsContainer.innerHTML = '';

  item.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option';
    div.textContent = opt;
    div.dataset.index = i;
    div.onclick = () => selectOption(div, i);
    optionsContainer.appendChild(div);
  });

  progress.textContent = `Question ${index + 1} of ${questions.length}`;
  scoreBox.textContent = `Score: ${score}`;
  prevBtn.style.display = index === 0 ? 'none' : 'inline-block';
  nextBtn.textContent = index === questions.length - 1 ? 'Submit' : 'Next';
}

function selectOption(el, chosenIndex) {
  if (answered[current]) return;
  const correctIndex = questions[current].answer;
  if (chosenIndex === correctIndex) {
    el.classList.add('correct');
    score++;
  } else {
    el.classList.add('wrong');
    optionsContainer.querySelectorAll('.option').forEach(c => {
      if (parseInt(c.dataset.index) === correctIndex) c.classList.add('correct');
    });
  }
  optionsContainer.querySelectorAll('.option').forEach(o => {
    o.classList.add('disabled');
    o.onclick = null;
  });
  answered[current] = true;
  scoreBox.textContent = `Score: ${score}`;
}

nextBtn.addEventListener('click', () => {
  if (current < questions.length - 1) {
    current++;
    loadQuestion(current);
  } else {
    finishQuiz();
  }
});

prevBtn.addEventListener('click', () => {
  if (current > 0) {
    current--;
    loadQuestion(current);
  }
});

function finishQuiz() {
  resultBox.style.display = 'block';
  resultScore.textContent = `You scored ${score} out of ${questions.length}`;
  nextBtn.style.display = 'none';
  prevBtn.style.display = 'none';
  restartBtn.style.display = 'inline-block';
}

restartBtn.addEventListener('click', () => {
  current = 0;
  score = 0;
  answered = Array(questions.length).fill(false);
  nextBtn.style.display = 'inline-block';
  prevBtn.style.display = 'none';
  restartBtn.style.display = 'none';
  loadQuestion(0);
});

loadQuestion(0);
