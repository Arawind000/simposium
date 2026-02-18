import { db, collection, addDoc } from "./firebase-config.js";

// Quiz Data
const questions = [
    // ... (keep questions array same, or just import/export it if I wanted to refactor more, but let's keep it simple)
    {
        id: 1,
        question: "1. Which HTML tag is used to create a drop-down list?",
        options: ['<input type="dropdown">', '<list>', '<select>', '<menu>'],
        correct: 2 // C) <select>
    },
    // ... (I will use multi_replace to avoid rewriting all questions)

    {
        id: 2,
        question: "2. What is the purpose of the <canvas> element in HTML5?",
        options: ["To display standard images", "To draw graphics on the fly via JavaScript", "To embed external video files", "To create a container for CSS grid layouts"],
        correct: 1 // B) To draw graphics on the fly via JavaScript
    },
    {
        id: 3,
        question: "3. Which attribute is used to open a hyperlink in a new browser tab?",
        options: ['target="_new"', 'target="_blank"', 'window="_new"', 'rel="external"'],
        correct: 1 // B) target="_blank"
    },
    {
        id: 4,
        question: "4. In HTML5, which semantic tag is best suited for wrapping the main navigation links?",
        options: ["<header>", "<ul>", "<nav>", "<section>"],
        correct: 2 // C) <nav>
    },
    {
        id: 5,
        question: "5. In CSS, what does the unit vh stand for?",
        options: ["Vertical Height", "Viewport Height", "Visual Heading", "Vector Height"],
        correct: 1 // B) Viewport Height
    },
    {
        id: 6,
        question: "6. Which CSS property dictates the stack order of overlapping elements?",
        options: ["stack-order", "position", "z-index", "overlap"],
        correct: 2 // C) z-index
    },
    {
        id: 7,
        question: "7. How do you apply a CSS style to all <p> elements that are inside a <div>?",
        options: ["div + p", "div > p", "div, p", "div p"],
        correct: 3 // D) div p
    },
    {
        id: 8,
        question: "8. What is the default direction of a CSS Flexbox container?",
        options: ["column", "row", "grid", "block"],
        correct: 1 // B) row
    },
    {
        id: 9,
        question: "9. Which of the following is NOT a valid value for the CSS position property?",
        options: ["static", "absolute", "float", "sticky"],
        correct: 2 // C) float
    },
    {
        id: 10,
        question: "10. Which JavaScript method converts a JSON string into a readable JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.convert()"],
        correct: 1 // B) JSON.parse()
    },
    {
        id: 11,
        question: "11. What is the output of typeof null in JavaScript?",
        options: ['"null"', '"undefined"', '"object"', '"string"'],
        correct: 2 // C) "object"
    },
    {
        id: 12,
        question: "12. Which method is used to add one or more elements to the end of an array?",
        options: ["pop()", "shift()", "push()", "append()"],
        correct: 2 // C) push()
    },
    {
        id: 13,
        question: '13. How do you accurately select an element with the ID "main-title" in JavaScript?',
        options: ['document.querySelector("main-title")', 'document.getElement("main-title")', 'document.getElementById("main-title")', 'document.selectId("main-title")'],
        correct: 2 // C) document.getElementById("main-title")
    },
    {
        id: 14,
        question: "14. What is the main difference between == and === in JavaScript?",
        options: ["== checks type only, === checks value only", "== checks value, === checks both value and type", "There is no difference", "=== is used only for comparing arrays"],
        correct: 1 // B) == checks value, === checks both value and type
    },
    {
        id: 15,
        question: "15. Which keyword is used to declare a variable that is block-scoped and can be updated later?",
        options: ["var", "let", "const", "function"],
        correct: 1 // B) let
    },
    {
        id: 16,
        question: '16. In Figma, what is the purpose of "Auto Layout"?',
        options: ["To automatically generate CSS and HTML code", "To create dynamic frames that resize based on their content", "To animate transitions between pages", "To align elements randomly"],
        correct: 1 // B) To create dynamic frames that resize based on their content
    },
    {
        id: 17,
        question: "17. What is the keyboard shortcut to quickly add a Text layer in Figma?",
        options: ["A", "Ctrl + T", "T", "Shift + Text"],
        correct: 2 // C) T
    },
    {
        id: 18,
        question: "18. Which Figma feature allows you to create a master UI element that can be reused across your design while maintaining consistency?",
        options: ["Groups", "Frames", "Components", "Instances"],
        correct: 2 // C) Components
    },
    {
        id: 19,
        question: "19. If you want to view how your Figma design will look on a mobile device and test interactions, which mode should you enter?",
        options: ["Design Mode", "Inspect Mode", "Prototype/Present Mode", "Developer Mode"],
        correct: 2 // C) Prototype/Present Mode
    },
    {
        id: 20,
        question: "20. Which feature in Adobe XD is explicitly designed to instantly duplicate a gallery or list of items both horizontally and vertically?",
        options: ["Component States", "Repeat Grid", "Duplicate Matrix", "Auto-Animate"],
        correct: 1 // B) Repeat Grid
    },
    {
        id: 21,
        question: '21. What is the primary function of the "Prototype" workspace in Adobe XD?',
        options: ["Drawing vector illustrations", "Writing HTML/CSS code", "Connecting artboards to create interactive flows", "Editing photo colors and contrast"],
        correct: 2 // C) Connecting artboards to create interactive flows
    },
    {
        id: 22,
        question: '22. When using "Auto-Animate" in Adobe XD, what is required for the animation to work properly between two artboards?',
        options: ["The layers must have the exact same name on both artboards", "The elements must be converted to symbols", "Both artboards must have a transparent background", "The files must be saved to the cloud"],
        correct: 0 // A) The layers must have the exact same name on both artboards
    },
    {
        id: 23,
        question: "23. Which specific element in Canva is used to drag and drop an image so it takes on a specific shape (like a circle or a star)?",
        options: ["Grids", "Shapes", "Frames", "Masks"],
        correct: 2 // C) Frames
    },
    {
        id: 24,
        question: "24. If you need an image with a transparent background downloaded from Canva, which format is required?",
        options: ["JPG", "PDF Print", "MP4", "PNG"],
        correct: 3 // D) PNG
    },
    {
        id: 25,
        question: '25. What is the primary function of Canva\'s "Brand Kit" feature?',
        options: ["To buy premium templates", "To save and apply a consistent set of fonts, logos, and color palettes", "To track the analytics of published designs", "To automatically translate text into other languages"],
        correct: 1 // B) To save and apply a consistent set of fonts, logos, and color palettes
    }
];

// App State
let state = {
    currentQuestionIndex: 0,
    score: 0,
    userName: "",
    userEmail: "",
    userCollege: "",
    userMobile: "",
    userYear: "",
    timer: 1800, // Seconds per question (optional: or total quiz time)
    timerInterval: null,
    selectedOption: null,
    answers: []
};

// DOM Elements
const screens = {
    welcome: document.getElementById('welcome-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const userForm = document.getElementById('user-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const collegeInput = document.getElementById('college');
const mobileInput = document.getElementById('mobile');
const yearInput = document.getElementById('year');

const quizUI = {
    questionCount: document.getElementById('question-count'),
    progressFill: document.getElementById('progress-fill'),
    requestText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    nextBtn: document.getElementById('next-btn'),
    prevBtn: document.getElementById('prev-btn'),
    timeLeft: document.getElementById('time-left')
};

const resultUI = {
    greeting: document.getElementById('greeting-msg'),
    finalScore: document.getElementById('final-score'),
    percentage: document.getElementById('percentage'),
    restartBtn: document.getElementById('restart-btn')
};

// Helper Functions
const switchScreen = (screenName) => {
    Object.values(screens).forEach(screen => screen.classList.add('hidden'));
    screens[screenName].classList.remove('hidden');
    screens[screenName].classList.add('active');
};

const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

// Logic
const startQuiz = (e) => {
    e.preventDefault();
    const name = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const college = collegeInput.value.trim();
    const mobile = mobileInput.value.trim();
    const year = yearInput.value;

    if (!name || !email || !college || !mobile || !year) {
        alert("Please fill in all fields correctly.");
        return;
    }

    if (!/^\d{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    state.userName = name;
    state.userEmail = email;
    state.userCollege = college;
    state.userMobile = mobile;
    state.userYear = year;
    state.currentQuestionIndex = 0;
    state.score = 0;
    state.answers = new Array(questions.length).fill(null);

    switchScreen('quiz');
    loadQuestion();
    startTimer();
};

const loadQuestion = () => {
    const currentQuestion = questions[state.currentQuestionIndex];

    // Update Progress
    quizUI.questionCount.textContent = `Question ${state.currentQuestionIndex + 1}/${questions.length}`;
    const progressPercent = ((state.currentQuestionIndex) / questions.length) * 100;
    quizUI.progressFill.style.width = `${progressPercent}%`;

    // Render Question
    quizUI.requestText.textContent = currentQuestion.question;

    // Render Options
    quizUI.optionsContainer.innerHTML = '';

    // Restore selection
    state.selectedOption = state.answers[state.currentQuestionIndex];

    // Button States
    quizUI.prevBtn.disabled = state.currentQuestionIndex === 0;
    quizUI.nextBtn.disabled = state.selectedOption === null;

    if (state.currentQuestionIndex === questions.length - 1) {
        quizUI.nextBtn.textContent = 'Finish Quiz';
    } else {
        quizUI.nextBtn.textContent = 'Next Question';
    }

    currentQuestion.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        if (index === state.selectedOption) {
            btn.classList.add('selected');
        }
        btn.textContent = option;

        btn.addEventListener('click', () => selectOption(index, btn));
        quizUI.optionsContainer.appendChild(btn);
    });
};

const selectOption = (index, btnElement) => {
    // Remove selected class from all
    const allOptions = quizUI.optionsContainer.querySelectorAll('.option-btn');
    allOptions.forEach(btn => btn.classList.remove('selected'));

    // Highlight selected
    btnElement.classList.add('selected');
    state.selectedOption = index;
    state.answers[state.currentQuestionIndex] = index;
    quizUI.nextBtn.disabled = false;
};

const nextQuestion = () => {
    if (state.currentQuestionIndex < questions.length - 1) {
        state.currentQuestionIndex++;
        loadQuestion();
    } else {
        finishQuiz();
    }
};

const prevQuestion = () => {
    if (state.currentQuestionIndex > 0) {
        state.currentQuestionIndex--;
        loadQuestion();
    }
};

const startTimer = () => {
    // 30 minutes total for 25 questions
    let totalSeconds = 1800;

    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
        totalSeconds--;
        quizUI.timeLeft.textContent = formatTime(totalSeconds);

        if (totalSeconds <= 0) {
            clearInterval(state.timerInterval);
            finishQuiz();
        }
    }, 1000);
};

const finishQuiz = () => {
    clearInterval(state.timerInterval);

    // Calculate Score
    let score = 0;
    state.answers.forEach((answer, index) => {
        if (answer === questions[index].correct) {
            score++;
        }
    });
    state.score = score;
    // Save Result to LocalStorage
    const resultData = {
        name: state.userName,
        email: state.userEmail,
        college: state.userCollege,
        mobile: state.userMobile,
        year: state.userYear,
        score: state.score,
        total: questions.length,
        percentage: Math.round((state.score / questions.length) * 100),
        date: new Date().toLocaleString()
    };

    saveResult(resultData);

    resultUI.greeting.textContent = `Great job, ${state.userName}!`;
    resultUI.finalScore.textContent = `${state.score} / ${questions.length}`;

    const percent = Math.round((state.score / questions.length) * 100);
    resultUI.percentage.textContent = `${percent}%`;

    switchScreen('result');
};

const restartQuiz = () => {
    switchScreen('welcome');
    userForm.reset();
};

const saveResult = async (result) => {
    try {
        await addDoc(collection(db, "results"), result);
        console.log("Document written with ID: ", result.email);
    } catch (e) {
        console.error("Error adding document: ", e);
        alert("Error saving result! Please try again.");
    }
};

// Event Listeners
userForm.addEventListener('submit', startQuiz);
quizUI.nextBtn.addEventListener('click', nextQuestion);
quizUI.prevBtn.addEventListener('click', prevQuestion);
resultUI.restartBtn.addEventListener('click', restartQuiz);
