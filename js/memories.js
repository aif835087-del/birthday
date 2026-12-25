
// ==========================================
// THE BIRTHDAY GIRL'S CHAOS TEST
// ==========================================

const questions = [
    {
        category: "PERSONALITY CHECK",
        question: "What's your natural state of existence?",
        options: [
            { text: "Being an absolute menace", points: 3, feedback: "Honestly, nobody expected anything else. 😭" },
            { text: "Living in my own little world", points: 2, feedback: "Main character syndrome detected. ✨" },
            { text: "Being everyone's favourite human", points: 1, feedback: "Okay, miss innocent. We see you. ♡" }
        ]
    },
    {
        category: "DAILY LIFE",
        question: "What's your most likely response to a problem?",
        options: [
            { text: "Panic first, think later", points: 3, feedback: "A very reliable problem-solving strategy. 💀" },
            { text: "Pretend it doesn't exist", points: 2, feedback: "If you ignore it, does it even exist?" },
            { text: "Figure it out eventually", points: 1, feedback: "Look at you being responsible. Suspicious." }
        ]
    },
    {
        category: "SIBLING ENERGY",
        question: "Who's more annoying?",
        options: [
            { text: "Obviously you", points: 1, feedback: "Correct. Finally, some self-awareness. 😭" },
            { text: "Obviously me", points: 3, feedback: "Nice try. I'm clearly the victim here." },
            { text: "We're equally annoying", points: 2, feedback: "A perfectly balanced disaster. 🤝" }
        ]
    },
    {
        category: "VERY IMPORTANT",
        question: "What's your ultimate superpower?",
        options: [
            { text: "Making everything chaotic", points: 3, feedback: "A gift. A curse. A public safety concern." },
            { text: "Making people smile", points: 1, feedback: "Okay, that was actually wholesome. ♡" },
            { text: "Being dramatic for no reason", points: 2, feedback: "The drama department called. They want you back." }
        ]
    },
    {
        category: "HONESTY CHECK",
        question: "How often are you actually right?",
        options: [
            { text: "Always. No further questions.", points: 3, feedback: "The confidence is impressive. The accuracy? Debatable." },
            { text: "Most of the time, obviously.", points: 2, feedback: "We'll let you have this one." },
            { text: "I just make things up sometimes.", points: 1, feedback: "At least we appreciate the honesty. 😭" }
        ]
    },
    {
        category: "FINAL QUESTION",
        question: "What's the best thing about having a brother like me?",
        options: [
            { text: "Free entertainment and unlimited teasing", points: 3, feedback: "And yet you still haven't blocked me. ♡" },
            { text: "Someone who's always got my back", points: 1, feedback: "Okay, that's genuinely sweet." },
            { text: "Someone equally stupid to share the chaos", points: 2, feedback: "Two idiots. One questionable friendship." }
        ]
    }
];

const quiz = document.getElementById("birthday-quiz");
const quizContent = quiz.querySelector(".quiz-content");

const questionCounter = document.getElementById("question-counter");
const quizProgress = document.getElementById("quiz-progress");
const quizCategory = document.getElementById("quiz-category");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const quizNext = document.getElementById("quiz-next");
const quizResult = document.getElementById("quiz-result");

let currentQuestion = 0;
let totalPoints = 0;
let answered = false;


// Display a question
function showQuestion() {
    const question = questions[currentQuestion];

    answered = false;

    questionCounter.textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;

    quizProgress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    quizCategory.textContent = question.category;
    quizQuestion.textContent = question.question;

    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";
    quizNext.hidden = true;

    question.options.forEach((option) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "quiz-option";
        button.textContent = option.text;

        button.addEventListener("click", () => {
            selectAnswer(option, button);
        });

        quizOptions.appendChild(button);
    });
}


// Handle an answer
function selectAnswer(option, selectedButton) {
    if (answered) return;

    answered = true;
    totalPoints += option.points;

    const allOptions = quizOptions.querySelectorAll(".quiz-option");

    allOptions.forEach((button) => {
        button.disabled = true;
    });

    selectedButton.classList.add("selected");

    quizFeedback.textContent = option.feedback;
    quizNext.hidden = false;

    quizNext.textContent =
        currentQuestion === questions.length - 1
            ? "REVEAL MY RESULT ✨"
            : "NEXT QUESTION →";
}


// Move to the next question
quizNext.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});


// Show the final result
function showResult() {
    quizContent.hidden = true;
    quizProgress.style.width = "100%";

    let title;
    let description;

    if (totalPoints >= 15) {
        title = "THE CERTIFIED CHAOS QUEEN 👑";
        description = "A walking plot twist. A professional menace. An absolute legend. Never change.";
    } else if (totalPoints >= 10) {
        title = "THE MAIN CHARACTER ✨";
        description = "A little dramatic, a little chaotic, and somehow always the centre of attention.";
    } else {
        title = "THE SECRET SOFTIE ♡";
        description = "Pretending to be innocent while secretly being everyone's favourite person.";
    }

    quizResult.innerHTML = `
        <p class="quiz-category">YOUR OFFICIAL, TOTALLY SCIENTIFIC RESULT</p>
        <h3>${title}</h3>
        <p>${description}</p>
        <p class="quiz-score">CHAOS POINTS: ${totalPoints} / ${questions.length * 3}</p>
        <button type="button" class="quiz-next" id="quiz-restart">
            TAKE THE TEST AGAIN ↻
        </button>
    `;

    quizResult.hidden = false;

    document.getElementById("quiz-restart").addEventListener("click", restartQuiz);
}


// Restart the quiz
function restartQuiz() {
    currentQuestion = 0;
    totalPoints = 0;

    quizResult.hidden = true;
    quizContent.hidden = false;

    showQuestion();
}


// Start the quiz
showQuestion();



// ==========================================
// BIRTHDAY GIRL'S CLICKING SPEED CHALLENGE
// ==========================================

const giftArena = document.getElementById("gift-arena");
const giftTarget = document.getElementById("gift-target");
const giftScore = document.getElementById("gift-score");
const giftStatus = document.getElementById("gift-status");
const giftInstructions = document.getElementById("gift-instructions");
const giftMessage = document.getElementById("gift-message");
const giftResult = document.getElementById("gift-result");
const startGiftGame = document.getElementById("start-gift-game");

let clicks = 0;
let timeLeft = 15;
let gameActive = false;
let countdown = null;

const GAME_DURATION = 15;


// Move gift to a random position
function moveGift() {
    const maxX = giftArena.clientWidth - giftTarget.offsetWidth;
    const maxY = giftArena.clientHeight - giftTarget.offsetHeight;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    giftTarget.style.left = `${x}px`;
    giftTarget.style.top = `${y}px`;
}


// Start the challenge
function startClickingGame() {
    clearInterval(countdown);

    clicks = 0;
    timeLeft = GAME_DURATION;
    gameActive = true;

    giftScore.textContent = clicks;
    giftStatus.textContent = `TIME: ${timeLeft}s`;
    giftMessage.textContent = "GO GO GO!! 🎁";

    giftInstructions.hidden = true;
    giftResult.hidden = true;
    giftTarget.hidden = false;

    moveGift();

    countdown = setInterval(() => {
        timeLeft--;

        giftStatus.textContent = `TIME: ${timeLeft}s`;

        if (timeLeft <= 0) {
            endClickingGame();
        }
    }, 1000);
}


// Handle gift clicks
giftTarget.addEventListener("click", () => {
    if (!gameActive) return;

    clicks++;

    giftScore.textContent = clicks;

    giftMessage.textContent =
        clicks % 5 === 0
            ? "OKAYYY SPEED DEMON 😭"
            : "GOT ONE!! KEEP GOING 🎀";

    moveGift();
});


// End the challenge
function endClickingGame() {
    gameActive = false;

    clearInterval(countdown);

    giftTarget.hidden = true;
    giftStatus.textContent = "TIME'S UP!";

    let title;
    let message;

    if (clicks >= 25) {
        title = "THE CLICKING LEGEND 👑";
        message = "WHAT EVEN WAS THAT SPEED?! Calm down, birthday girl.";
    } else if (clicks >= 15) {
        title = "THE SPEED DEMON ⚡";
        message = "Okay, somebody has been training in secret.";
    } else if (clicks >= 8) {
        title = "THE LITTLE CHAOS MACHINE 🎀";
        message = "Not bad! But I expected a little more chaos.";
    } else {
        title = "THE SLEEPY POTATO 🥔";
        message = "Were you clicking or taking a nap between gifts?";
    }

    giftMessage.textContent = "The challenge is over. ♡";

    giftResult.innerHTML = `
        <div class="gift-result-content">
            <span class="gift-result-icon">🎁</span>
            <p class="quiz-category">YOUR OFFICIAL RESULT</p>
            <h3>${title}</h3>
            <p class="quiz-score">${clicks} GIFTS CAUGHT IN 15 SECONDS</p>
            <p>${message}</p>
            <p>Happy Birthday, you absolute menace. ♡</p>

            <button type="button" id="replay-gift-game">
                TRY AGAIN ↻
            </button>
        </div>
    `;

    giftResult.hidden = false;

    document.getElementById("replay-gift-game")
        .addEventListener("click", startClickingGame);
}


// Start button
startGiftGame.addEventListener("click", startClickingGame);

// BACKGROUND BIRTHDAY MUSIC
const birthdayAudio = document.getElementById("birthday-audio");

if (birthdayAudio) {
    birthdayAudio.volume = 0.45;

    const startMusic = () => {
        birthdayAudio.play()
            .then(() => {
                document.removeEventListener("pointerdown", startMusic);
                document.removeEventListener("keydown", startMusic);
            })
            .catch(error => {
                console.log("Waiting for user interaction:", error);
            });
    };

    // Try autoplay first
    startMusic();

    // If the browser blocks autoplay, start on first interaction
    document.addEventListener("pointerdown", startMusic);
    document.addEventListener("keydown", startMusic);
}