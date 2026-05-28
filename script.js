// track current position in story
let currentState = 0;

// get question element from HTML
const questionElement = document.getElementById("question");

// get answers container from HTML
const answersElement = document.getElementById("answers");

/**
 * function to render question and buttons
 */
function renderQuestion() {

    // clear old answers
    answersElement.innerHTML = "";

    // PART 1 + PART 2 + PART 3 combined
    if (currentState === 0) {

        questionElement.textContent = "You wake up in a dark forest. What do you do?";

        // button 1
        const btn1 = document.createElement("button");
        btn1.textContent = "Go left";
        btn1.addEventListener("click", () => {
            currentState = 1;
            renderQuestion();
        });

        // button 2
        const btn2 = document.createElement("button");
        btn2.textContent = "Go right";
        btn2.addEventListener("click", () => {
            currentState = 2;
            renderQuestion();
        });

        // add buttons
        answersElement.appendChild(btn1);
        answersElement.appendChild(btn2);
    }
}

// run first time
renderQuestion();