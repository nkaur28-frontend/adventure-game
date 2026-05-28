// track current position in story
let currentState = 0;

// story data (clean structure)
const story = {
    0: {
        text: "You wake up in a dark forest. What do you do?",
        options: [
            { text: "Go left", next: 1 },
            { text: "Go right", next: 2 }
        ]
    },
    1: {
        text: "You find a river. What do you do?",
        options: [
            { text: "Swim across", next: 3 },
            { text: "Go back", next: 0 }
        ]
    },
    2: {
        text: "A wild animal appears!",
        options: [
            { text: "Run away", next: 5 },
            { text: "Fight", next: 4 }
        ]
    },
    3: {
        text: "You crossed the river safely. You win!",
        options: [
            { text: "Restart", next: 0 }
        ]
    },
    4: {
        text: "You fought bravely but lost. Game over.",
        options: [
            { text: "Restart", next: 0 }
        ]
    },
    5: {
        text: "You ran away safely. You win!",
        options: [
            { text: "Restart", next: 0 }
        ]
    }
};



// get elements
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");

/**
 * render question and options
 */
function renderQuestion() {

    const current = story[currentState];

    // update question
    questionElement.textContent = current.text;

    // clear old buttons
    answersElement.innerHTML = "";

    // loop through options (cleaner than if-else)
    current.options.forEach(option => {

        const button = document.createElement("button");
        button.textContent = option.text;

        button.addEventListener("click", () => {
            currentState = option.next;
            console.log("Current State:", currentState);
            renderQuestion();
        });

        answersElement.appendChild(button);
    });
}

// start game
renderQuestion();