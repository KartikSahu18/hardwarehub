
// HARDWARE COMPONENT SEARCH AND FILTER

const searchInput = document.getElementById("componentSearch");

const filterButtons = document.querySelectorAll(".filter-btn");

const hardwareCards = document.querySelectorAll(".hardware-card");

const componentCount = document.getElementById("componentCount");

const noResults = document.getElementById("noResults");

let activeCategory = "all";

function filterComponents() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    hardwareCards.forEach(card => {

        const name = card.dataset.name.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = name.includes(searchValue);

        const matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;

        if (matchesSearch && matchesCategory) {

            card.classList.remove("hide");

            visibleCount++;

        } else {

            card.classList.add("hide");

        }

    });

    componentCount.textContent =
        visibleCount + " Components";

    if (visibleCount === 0) {

        noResults.classList.add("show");

    } else {

        noResults.classList.remove("show");

    }

}


// SEARCH EVENT

if (searchInput) {

    searchInput.addEventListener("input", filterComponents);

}


// CATEGORY FILTER EVENT

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = button.dataset.filter;

        filterComponents();

    });

});

// SPECIFICATIONS PAGE FILTER

const specTabs = document.querySelectorAll(".spec-tab");

const specCards = document.querySelectorAll(".spec-card");

specTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        specTabs.forEach(btn => {
            btn.classList.remove("active");
        });

        tab.classList.add("active");

        const selected = tab.dataset.spec;

        specCards.forEach(card => {

            const type = card.dataset.type;

            if (selected === "all" || selected === type) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});

/* HARDWARE KNOWLEDGE QUIZ */

const questions = [
    {
        question: "Which component is known as the brain of a computer?",
        options: ["RAM", "CPU", "Hard Disk", "Monitor"],
        answer: 1
    },
    {
        question: "Which component stores data temporarily?",
        options: ["SSD", "ROM", "RAM", "HDD"],
        answer: 2
    },
    {
        question: "What is the full form of CPU?",
        options: [
            "Central Processing Unit",
            "Computer Processing Unit",
            "Central Program Unit",
            "Control Processing Unit"
        ],
        answer: 0
    },
    {
        question: "Which component displays visual output?",
        options: ["Keyboard", "Mouse", "Monitor", "CPU"],
        answer: 2
    },
    {
        question: "Which device is used for permanent storage?",
        options: ["RAM", "Cache", "Register", "SSD"],
        answer: 3
    },
    {
        question: "Which component connects all major hardware parts?",
        options: ["Motherboard", "Mouse", "Speaker", "Printer"],
        answer: 0
    },
    {
        question: "Which component is mainly responsible for graphics processing?",
        options: ["PSU", "GPU", "RAM", "HDD"],
        answer: 1
    },
    {
        question: "What is the full form of USB?",
        options: [
            "Universal System Board",
            "United Serial Bus",
            "Universal Serial Bus",
            "Universal Storage Box"
        ],
        answer: 2
    },
    {
        question: "Which component supplies power to computer parts?",
        options: ["GPU", "PSU", "RAM", "CPU"],
        answer: 1
    },
    {
        question: "Which device is commonly used to enter text?",
        options: ["Monitor", "Printer", "Speaker", "Keyboard"],
        answer: 3
    }
];

const quizBox = document.getElementById("quiz-box");

if (quizBox) {

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionText = document.getElementById("question");
    const optionsBox = document.getElementById("options");
    const questionNumber = document.getElementById("question-number");
    const scoreDisplay = document.getElementById("score-display");
    const nextButton = document.getElementById("next-btn");
    const feedback = document.getElementById("feedback");
    const progress = document.getElementById("progress");

    function loadQuestion() {

        answered = false;

        const q = questions[currentQuestion];

        questionNumber.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        scoreDisplay.textContent = `Score: ${score}`;

        questionText.textContent = q.question;

        optionsBox.innerHTML = "";
        feedback.textContent = "";

        nextButton.disabled = true;

        progress.style.width =
            `${((currentQuestion + 1) / questions.length) * 100}%`;

        q.options.forEach((option, index) => {

            const button = document.createElement("button");

            button.className = "quiz-option";
            button.textContent = option;

            button.addEventListener("click", () => {
                checkAnswer(index);
            });

            optionsBox.appendChild(button);
        });

        nextButton.textContent =
            currentQuestion === questions.length - 1
            ? "Show Result →"
            : "Next Question →";
    }

    function checkAnswer(selectedIndex) {

        if (answered) return;

        answered = true;

        const q = questions[currentQuestion];
        const buttons = optionsBox.querySelectorAll(".quiz-option");

        buttons.forEach((button, index) => {

            button.disabled = true;

            if (index === q.answer) {
                button.classList.add("correct");
            }

            if (index === selectedIndex && index !== q.answer) {
                button.classList.add("wrong");
            }
        });

        if (selectedIndex === q.answer) {
            score++;
            feedback.textContent = "✓ Correct Answer!";
            feedback.style.color = "#22c55e";
        } else {
            feedback.textContent =
                "✗ Incorrect! Correct answer: " + q.options[q.answer];
            feedback.style.color = "#f87171";
        }

        scoreDisplay.textContent = `Score: ${score}`;
        nextButton.disabled = false;
    }

    function showResult() {

        quizBox.style.display = "none";

        const resultBox = document.getElementById("result-box");
        resultBox.style.display = "block";

        document.getElementById("final-score").textContent =
            `${score}/${questions.length}`;

        const percentage = (score / questions.length) * 100;

        let message = "";

        if (percentage >= 80) {
            message = "Excellent! You are a Hardware Expert!";
        } else if (percentage >= 50) {
            message = "Good Job! Keep Learning!";
        } else {
            message = "Keep Practicing! You Can Improve!";
        }

        document.getElementById("result-message").textContent = message;
    }

    nextButton.addEventListener("click", () => {

        if (!answered) return;

        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            loadQuestion();
        } else {
            showResult();
        }
    });

    window.restartQuiz = function () {

        currentQuestion = 0;
        score = 0;

        document.getElementById("result-box").style.display = "none";
        quizBox.style.display = "block";

        loadQuestion();
    };

    loadQuestion();
}
