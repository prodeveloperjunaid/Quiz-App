const questions = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "London", "Berlin", "Madrid"],
        correct: 0
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
        correct: 1
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const questionNumEl = document.getElementById('questionNum');
const totalQuestionsEl = document.getElementById('totalQuestions');
const scoreEl = document.getElementById('score');
const nextBtn = document.getElementById('nextBtn');
const resultBox = document.getElementById('resultBox');
const finalScoreEl = document.getElementById('finalScore');
const finalTotalEl = document.getElementById('finalTotal');
const resultMessageEl = document.getElementById('resultMessage');
const restartBtn = document.getElementById('restartBtn');

function loadQuestion() {
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    questionNumEl.textContent = currentQuestion + 1;
    totalQuestionsEl.textContent = questions.length;
    
    optionsEl.innerHTML = '';
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option';
        btn.textContent = option;
        btn.dataset.answer = index;
        btn.addEventListener('click', selectAnswer);
        optionsEl.appendChild(btn);
    });
    
    nextBtn.disabled = true;
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const correctIndex = questions[currentQuestion].correct;
    const options = optionsEl.querySelectorAll('.option');
    
    options.forEach(option => {
        option.disabled = true;
    });
    
    if (parseInt(selectedBtn.dataset.answer) === correctIndex) {
        selectedBtn.classList.add('correct');
        score++;
        scoreEl.textContent = score;
    } else {
        selectedBtn.classList.add('wrong');
        options[correctIndex].classList.add('correct');
    }
    
    nextBtn.disabled = false;
}

function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    finalScoreEl.textContent = score;
    finalTotalEl.textContent = questions.length;
    
    const percentage = (score / questions.length) * 100;
    if (percentage === 100) {
        resultMessageEl.textContent = "Perfect! You're a genius!";
    } else if (percentage >= 80) {
        resultMessageEl.textContent = "Great job! Well done!";
    } else if (percentage >= 60) {
        resultMessageEl.textContent = "Good effort! Keep practicing!";
    } else if (percentage >= 40) {
        resultMessageEl.textContent = "Not bad! Try again!";
    } else {
        resultMessageEl.textContent = "Keep learning! You can do better!";
    }
    
    resultBox.classList.add('show');
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    scoreEl.textContent = 0;
    resultBox.classList.remove('show');
    loadQuestion();
}

nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

loadQuestion();
