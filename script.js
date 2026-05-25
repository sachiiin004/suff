const quizData = [
    {
        question: "your brother gf birth date?",
        answers: [
            "01",
            "02",
            "03",
            "04"
        ],
        correct: 3
    },
    {
        question: "have anyy bf?",
        answers: ["noo", "yezz"],
        correct: 0
    },
    {
        question: "uhh see your brother gf?",
        answers: ["yezz chidhood photo", "noo", "yezz", "All of these"],
        correct: 0
    },
    {
         question: "uhhh luvv me?",
        answers: ["nopee", "yezzz"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const scoreEl = document.getElementById("score");

// Result message
const resultMessage = document.createElement("div");
resultMessage.style.marginTop = "15px";
resultMessage.style.fontWeight = "bold";
document.querySelector(".quiz-container").appendChild(resultMessage);

function loadQuestion() {

    answersEl.innerHTML = "";
    resultMessage.innerHTML = "";

    let q = quizData[currentQuestion];

    questionEl.innerText = q.question;

    q.answers.forEach((answer, index) => {

        let btn = document.createElement("button");

        btn.innerText = answer;
        btn.classList.add("answer-btn");

        btn.onclick = function () {

            let allBtns = document.querySelectorAll(".answer-btn");

            allBtns.forEach(button => button.disabled = true);

            if (index === q.correct) {

                score++;

                btn.style.background = "green";

                resultMessage.innerHTML = "✅ Correct Answer!";
                resultMessage.style.color = "green";

            } else {

                btn.style.background = "red";

                allBtns[q.correct].style.background = "green";

                resultMessage.innerHTML = "❌ Wrong Answer!";
                resultMessage.style.color = "red";
            }
        };

        answersEl.appendChild(btn);
    });
}

nextBtn.onclick = function () {

    currentQuestion++;

    if (currentQuestion < quizData.length) {

        loadQuestion();

    } else {

        showScore();
    }
};

function showScore() {

    questionEl.innerHTML = "🎉 Quiz Completed!";

    answersEl.innerHTML = "";

    nextBtn.style.display = "none";

    let emoji = "😎";

    if (score === quizData.length) {

        emoji = "🏆";

    } else if (score < 2) {

        emoji = "😅";
    }

    scoreEl.innerHTML =
        "Your Score: " + score + " / " + quizData.length + " " + emoji;

    let restartBtn = document.createElement("button");

    restartBtn.innerText = "Restart Quiz";

    restartBtn.onclick = function () {

        currentQuestion = 0;

        score = 0;

        nextBtn.style.display = "inline-block";

        scoreEl.innerHTML = "";

        restartBtn.remove();

        loadQuestion();
    };

    document.querySelector(".quiz-container").appendChild(restartBtn);
}

loadQuestion();
