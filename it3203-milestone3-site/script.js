script.js
// Quiz data: questions about responsive design & accessibility
const quizQuestions = [
  {
    question: "What is the main goal of responsive web design?",
    options: [
      "To create separate websites for each device",
      "To make one site that adapts to different screen sizes",
      "To disable zooming on mobile devices",
      "To use only fixed pixel layouts"
    ],
    answerIndex: 1
  },
  {
    question: "Which HTML element helps set up responsive behavior on mobile?",
    options: [
      "<meta name=\"viewport\" ...>",
      "<responsive>",
      "<device>",
      "<meta name=\"mobile\">"
    ],
    answerIndex: 0
  },
  {
    question: "CSS media queries are used to:",
    options: [
      "Change the HTML structure",
      "Apply styles based on device or viewport characteristics",
      "Store data in the browser",
      "Create animations only"
    ],
    answerIndex: 1
  },
  {
    question: "Which of the following is a common breakpoint for tablets?",
    options: ["100px", "320px", "768px", "1920px"],
    answerIndex: 2
  },
  {
    question:
      "Which WCAG principle focuses on making content available to the senses?",
    options: ["Operable", "Perceivable", "Robust", "Understandable"],
    answerIndex: 1
  },
  {
    question:
      "Which practice improves accessibility on images?",
    options: [
      "Using very large images only",
      "Leaving alt text empty for all images",
      "Providing meaningful alt text that describes the image",
      "Hiding all images with display: none"
    ],
    answerIndex: 2
  },
  {
    question: "A mobile-first design approach means:",
    options: [
      "Designing only for mobile phones",
      "Designing first for small screens, then enhancing for larger ones",
      "Using only percentages in CSS",
      "Disabling the desktop layout"
    ],
    answerIndex: 1
  },
  {
    question: "Which layout tool is commonly used to create flexible grids?",
    options: ["float: left;", "CSS Flexbox or Grid", "table layouts", "iframes"],
    answerIndex: 1
  }
];

// Render the quiz when the quiz container exists
const quizContainer = document.getElementById("quiz-container");
const submitButton = document.getElementById("submit-quiz");
const resetButton = document.getElementById("reset-quiz");
const resultElement = document.getElementById("quiz-result");

if (quizContainer && submitButton && resetButton && resultElement) {
  renderQuiz();

  submitButton.addEventListener("click", handleSubmit);
  resetButton.addEventListener("click", handleReset);
}

/**
 * Renders each question and its options into the quiz container.
 */
function renderQuiz() {
  quizContainer.innerHTML = "";

  quizQuestions.forEach((q, index) => {
    const questionCard = document.createElement("article");
    questionCard.className = "quiz-question";

    const title = document.createElement("h3");
    title.textContent = `Question ${index + 1}: ${q.question}`;
    questionCard.appendChild(title);

    q.options.forEach((optionText, optionIndex) => {
      const optionWrapper = document.createElement("label");
      optionWrapper.className = "quiz-option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `question-${index}`;
      input.value = optionIndex;

      const span = document.createElement("span");
      span.textContent = optionText;

      optionWrapper.appendChild(input);
      optionWrapper.appendChild(span);
      questionCard.appendChild(optionWrapper);
    });

    quizContainer.appendChild(questionCard);
  });

  resultElement.textContent = "";
}

/**
 * Handles quiz submission and displays the score and feedback.
 */
function handleSubmit() {
  let score = 0;
  let answeredCount = 0;

  quizQuestions.forEach((q, index) => {
    const selected = document.querySelector(
      `input[name="question-${index}"]:checked`
    );

    if (selected) {
      answeredCount++;
      const selectedIndex = Number(selected.value);
      if (selectedIndex === q.answerIndex) {
        score++;
      }
    }
  });

  if (answeredCount < quizQuestions.length) {
    resultElement.textContent =
      "Please answer all questions before submitting.";
    resultElement.style.color = "#b91c1c";
    return;
  }

  const percentage = Math.round((score / quizQuestions.length) * 100);
  let message = `You scored ${score} out of ${quizQuestions.length} (${percentage}%). `;

  if (percentage === 100) {
    message += "Excellent! You have a strong grasp of responsive design and accessibility.";
  } else if (percentage >= 75) {
    message += "Good job! Review any missed questions to strengthen your understanding.";
  } else {
    message += "Keep studying the research page and try again.";
  }

  resultElement.textContent = message;
  resultElement.style.color = "#065f46";
}

/**
 * Resets the quiz selections and result text.
 */
function handleReset() {
  const inputs = quizContainer.querySelectorAll("input[type='radio']");
  inputs.forEach((input) => {
    input.checked = false;
  });

  resultElement.textContent = "";
  resultElement.style.color = "#222";
}
