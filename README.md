# Assignment 4 – JavaScript Console Quiz Game

## Description
A simple quiz game that runs entirely in the browser console (no HTML or DOM).

- Questions and answers are stored in the `quizQuestions` array (8 questions, each an object with `question` and `answer`)
- `runQuiz()` contains all the logic
- A `for` loop asks each question with `prompt()`
- Input is cleaned with `trim()` and `toLowerCase()` so case and extra spaces don't matter
- An `if` statement checks the answer and updates `score`
- `alert()` gives instant feedback (correct, or the right answer if wrong)
- The final score is shown at the end

## How to run
1. Open any browser (Chrome, Edge, Firefox).
2. Press `F12` and open the **Console** tab.
3. Copy all the code from `quiz.js`, paste it into the console and press **Enter**.
4. Answer each prompt and read the alerts. The final score appears at the end.

(Chrome may ask you to type `allow pasting` the first time you paste into the console.)
