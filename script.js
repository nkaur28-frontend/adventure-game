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

    // START STATE
    if (currentState === 0) {

        questionElement.textContent = "You wake up in a dark forest. What do you do?";

        const btn1 = document.createElement("button");
        btn1.textContent = "Go left";
        btn1.addEventListener("click", () => {
            currentState = 1;
            renderQuestion();
        });

        const btn2 = document.createElement("button");
        btn2.textContent = "Go right";
        btn2.addEventListener("click", () => {
            currentState = 2;
            renderQuestion();
        });

        answersElement.appendChild(btn1);
        answersElement.appendChild(btn2);
    }

    // LEFT PATH
    else if (currentState === 1) {

        questionElement.textContent = "You find a river. What do you do?";

        const btn1 = document.createElement("button");
        btn1.textContent = "Swim across";
        btn1.addEventListener("click", () => {
            currentState = 3;
            renderQuestion();
        });

        const btn2 = document.createElement("button");
        btn2.textContent = "Go back";
        btn2.addEventListener("click", () => {
            currentState = 0;
            renderQuestion();
        });

        answersElement.appendChild(btn1);
        answersElement.appendChild(btn2);
    }

    // RIGHT PATH
    else if (currentState === 2) {

        questionElement.textContent = "A wild animal appears!";

        const btn1 = document.createElement("button");
        btn1.textContent = "Run away";
        btn1.addEventListener("click", () => {
            currentState = 0;
            renderQuestion();
        });

        const btn2 = document.createElement("button");
        btn2.textContent = "Fight";
        btn2.addEventListener("click", () => {
            currentState = 4;
            renderQuestion();
        });

        answersElement.appendChild(btn1);
        answersElement.appendChild(btn2);
    }

    // WIN STATE
    else if (currentState === 3) {

        questionElement.textContent = "You crossed the river safely. You win!";

        const btn = document.createElement("button");
        btn.textContent = "Restart";
        btn.addEventListener("click", () => {
            currentState = 0;
            renderQuestion();
        });

        answersElement.appendChild(btn);
    }

    // GAME OVER
    else if (currentState === 4) {

        questionElement.textContent = "You fought bravely but lost. Game over.";

        const btn = document.createElement("button");
        btn.textContent = "Restart";
        btn.addEventListener("click", () => {
            currentState = 0;
            renderQuestion();
        });

        answersElement.appendChild(btn);
    }
}

// run first time
renderQuestion();