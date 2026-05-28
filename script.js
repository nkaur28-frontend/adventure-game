// track current position in story
let currentState = 0;

// get question element from HTML
const questionElement = document.getElementById("question");

// get answers container from HTML
const answersElement = document.getElementById("answers");

// function to render question
function renderQuestion() {

    if (currentState === 0) {
        questionElement.textContent = "You wake up in a dark forest. What do you do?";
    }

    answersElement.innerHTML = "";
}

// run first time
renderQuestion();