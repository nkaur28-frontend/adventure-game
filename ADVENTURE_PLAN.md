# Game Title: The Lost Forest Adventure

## Story Introduction

You wake up alone in a mysterious forest. You don’t remember how you got there. The forest is quiet and you must decide how to survive and find a way out.


## Path 1: The River Path

### Decision 1

You hear water flowing nearby.

Go towards the river
Ignore the sound and stay in place

### Decision 2

If the user goes to the river:

Try to swim across
Follow the river bank

### Endings

Swim, You get caught in a strong current, Game Over
Follow river, You find a village, You Win


## Path 2: The Dark Cave

### Decision 1

You see a dark cave.

Enter the cave
Walk past the cave

### Decision 2

If the user enters the cave:

Light a torch
Walk in the dark

### Endings

No light, You fall into a pit, Game Over
Torch, You find hidden treasure, You Win

---

## Path 3: The Mountain Trail

### Decision 1

You see a steep mountain trail.

Climb the mountain
Stay at the bottom

### Decision 2

If the user climbs the mountain:

Climb quickly
Climb carefully

### Endings

Quickly, You slip and fall, Game Over
Carefully, You reach the top and escape, You Win

---

## Notes

The game includes 3 distinct paths
Each path contains at least 2 decision points
Each path leads to a unique ending
The story is interactive and changes based on user choices

# Code Review and Reflection

## Explanation of Code Functionality

This project is an adventure game built using HTML, CSS, and JavaScript. The game displays different story scenarios based on user choices. The `renderQuestion()` function updates the question text and it generates buttons for each available option. When a user clicks a button the game updates the `currentState` and loads the next part of the story.

## Description of Coding Process

I started by planning the story structure in a markdown file, creating multiple paths and decision points. Then I built the HTML layout to hold the game content. After that, I coded JavaScript logic to manage the story flow using a state-based system. In last I applied CSS styling and tested all possible paths to ensure the game works correctly.

## Discussion of Challenges Faced

One of the main challenges was managing the state transitions correctly. Initially some options caused the game to restart unexpectedly. I solved this by carefully defining each state and ensuring that all paths lead to valid story states. Another challenge was dynamically updating the buttons which I resolved using JavaScript DOM manipulation.

## Consideration of Improvements

In the future, I would improve this project by adding images, sound effects, and more complex story branches. I could also enhance the user interface with better styling and animations. Additionally I would consider adding a save feature so users can continue their progress later.

