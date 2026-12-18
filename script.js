
// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// BACK TO TOP

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// ARMENIAN CULTURE QUIZ

const questions = [
    {
        question: "Ո՞վ է ստեղծել հայոց այբուբենը։",
        answers: [
            "Մովսես Խորենացի",
            "Մեսրոպ Մաշտոց",
            "Կոմիտաս",
            "Գրիգոր Նարեկացի"
        ],
        correct: 1
    },
    {
        question: "Ո՞ր թվականին է ստեղծվել հայոց այբուբենը։",
        answers: [
            "301 թ.",
            "451 թ.",
            "405 թ.",
            "885 թ."
        ],
        correct: 2
    },
    {
        question: "Ո՞րն է հայկական ազգային պարը։",
        answers: [
            "Քոչարի",
            "Սամբա",
            "Տանգո",
            "Վալս"
        ],
        correct: 0
    },
    {
        question: "Ո՞րն է հայկական ավանդական հացը։",
        answers: [
            "Բագետ",
            "Լավաշ",
            "Պիցցա",
            "Կրուասան"
        ],
        correct: 1
    },
    {
        question: "Ո՞ր երաժշտական գործիքն է հայկական ազգային։",
        answers: [
            "Սաքսոֆոն",
            "Կիթառ",
            "Դուդուկ",
            "Ջութակ"
        ],
        correct: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");
const restartButton = document.getElementById("restartQuiz");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const finalResult = document.getElementById("finalResult");


// SHOW QUESTION

function showQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    progressText.textContent =
        `Հարց ${currentQuestion + 1} / ${questions.length}`;

    progressFill.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answersElement.innerHTML = "";
    feedbackElement.textContent = "";

    nextButton.style.display = "none";
    finalResult.textContent = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.className = "answer-btn";

        button.addEventListener("click", () => {
            checkAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}


// CHECK ANSWER

function checkAnswer(selectedIndex, selectedButton) {
    if (answered) return;

    answered = true;

    const correctIndex = questions[currentQuestion].correct;
    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedIndex === correctIndex) {
        score++;

        selectedButton.classList.add("correct");

        feedbackElement.textContent =
            "🎉 Ճիշտ է։ Ապրե՛ս։";
    } else {
        selectedButton.classList.add("wrong");

        buttons[correctIndex].classList.add("correct");

        feedbackElement.textContent =
            "❌ Սխալ պատասխան։ Փորձիր հիշել ճիշտ տարբերակը։";
    }

    nextButton.style.display = "inline-block";

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Տեսնել արդյունքը →";
    } else {
        nextButton.textContent = "Հաջորդ հարցը →";
    }
}


// NEXT QUESTION

nextButton.addEventListener("click", () => {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});


// SHOW RESULT

function showResult() {
    questionElement.textContent = "Խաղն ավարտվեց։ 🇦🇲";

    answersElement.innerHTML = "";

    progressText.textContent = "Ավարտված է";

    progressFill.style.width = "100%";

    feedbackElement.textContent = "";

    nextButton.style.display = "none";

    let message = "";

    if (score === 5) {
        message = "Գերազանց։ Դու հայկական մշակույթի իսկական գիտակ ես։ 🏆";
    } else if (score >= 3) {
        message = "Շատ լավ արդյունք։ Շարունակի՛ր բացահայտել Հայաստանը։ 🌟";
    } else {
        message = "Կարելի է ավելի լավ։ Ուսումնասիրի՛ր հայկական մշակույթը և կրկին փորձիր։ ❤️";
    }

    finalResult.innerHTML =
        `Քո արդյունքը՝ ${score} / ${questions.length}<br>${message}`;

    restartButton.style.display = "inline-block";
}


// RESTART QUIZ

restartButton.addEventListener("click", () => {
    currentQuestion = 0;
    score = 0;
    answered = false;

    restartButton.style.display = "none";
    nextButton.style.display = "none";

    showQuestion();
});


// START QUIZ

showQuestion();
