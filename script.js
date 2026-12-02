// ============================================================
// Assignment 4 - JavaScript Console Quiz Game
// Run: open the browser console, paste this whole file, press Enter.
// ============================================================

// Array of quiz questions; each item is an object with a question and an answer
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" },
  { question: "Which method converts a string to lowercase in JavaScript?", answer: "tolowercase" },
  { question: "What is the result of 5 + 3 * 2?", answer: "11" },
  { question: "Which symbol is used for single-line comments in JavaScript?", answer: "//" },
  { question: "Which HTML tag is used for the largest heading?", answer: "h1" },
  { question: "Which built-in function shows a popup message in the browser?", answer: "alert" }
];

// Function that holds all the quiz logic
function runQuiz() {
  let score = 0; // number of correct answers

  // Loop through each question one by one
  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];

    // Ask the question and store the response
    let userAnswer = prompt("Question " + (i + 1) + " of " + quizQuestions.length + ":\n" + current.question);

    // Handle Cancel (prompt returns null) as an empty answer
    if (userAnswer === null) {
      userAnswer = "";
    }

    // Normalize input: remove extra spaces and ignore letter case
    userAnswer = userAnswer.trim().toLowerCase();
    const correctAnswer = current.answer.trim().toLowerCase();

    // Check the answer and give immediate feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Your score: " + score);
    } else {
      alert("Wrong! The correct answer is: " + current.answer);
    }
  }

  // Display the final score
  alert("Quiz finished! Your final score is " + score + " out of " + quizQuestions.length + ".");
}

// Start the quiz
runQuiz();