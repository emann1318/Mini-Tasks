var questions = [
  {
    text: "What does HTML stand for?",
    choices: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language"
    ],
    correctIndex: 0
  },
  {
    text: "Which tag is used for the largest heading?",
    choices: ["h6", "h1", "head"],
    correctIndex: 1
  },
  {
    text: "What is CSS used for?",
    choices: [
      "Adding behavior",
      "Styling the page",
      "Storing data"
    ],
    correctIndex: 1
  },
  {
    text: "Which method adds an event listener in JavaScript?",
    choices: ["addEventListener", "onClickOnly", "listenEvent"],
    correctIndex: 0
  },
  {
    text: "What does DOM mean?",
    choices: [
      "Document Object Model",
      "Digital Order Manager",
      "Data Object Map"
    ],
    correctIndex: 0
  },
  {
    text: "Which property sets text color in CSS?",
    choices: ["font-color", "text-style", "color"],
    correctIndex: 2
  }
];

var currentIndex = 0;
var userAnswers = [];

var quizArea = document.getElementById("quizArea");
var resultArea = document.getElementById("resultArea");
var progressBar = document.getElementById("progressBar");
var questionNum = document.getElementById("questionNum");
var questionText = document.getElementById("questionText");
var choicesDiv = document.getElementById("choices");
var nextBtn = document.getElementById("nextBtn");
var scoreboard = document.getElementById("scoreboard");
var restartBtn = document.getElementById("restartBtn");

function updateProgress() {
  var total = questions.length;
  var done = currentIndex;
  var percent = (done / total) * 100;
  progressBar.style.width = percent + "%";
}

function showQuestion() {
  var q = questions[currentIndex];
  questionNum.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
  questionText.textContent = q.text;
  choicesDiv.innerHTML = "";

  var saved = userAnswers[currentIndex];

  for (var i = 0; i < q.choices.length; i++) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = q.choices[i];
    btn.dataset.choiceIndex = i;

    if (saved === i) {
      btn.classList.add("selected");
    }

    btn.addEventListener("click", function () {
      var idx = parseInt(this.dataset.choiceIndex, 10);
      userAnswers[currentIndex] = idx;

      var all = choicesDiv.querySelectorAll(".choice-btn");
      for (var j = 0; j < all.length; j++) {
        all[j].classList.remove("selected");
      }
      this.classList.add("selected");
    });

    choicesDiv.appendChild(btn);
  }

  if (currentIndex === questions.length - 1) {
    nextBtn.textContent = "Submit";
  } else {
    nextBtn.textContent = "Next";
  }

  updateProgress();
}

nextBtn.addEventListener("click", function () {
  if (userAnswers[currentIndex] === undefined) {
    alert("Please select an answer.");
    return;
  }

  if (currentIndex < questions.length - 1) {
    currentIndex++;
    showQuestion();
    updateProgress();
  } else {
    finishQuiz();
  }
});

function finishQuiz() {
  quizArea.style.display = "none";
  resultArea.style.display = "block";
  progressBar.style.width = "100%";

  var html = "<table><thead><tr>";
  html += "<th>Question</th><th>Your answer</th><th>Correct answer</th><th>Marks</th>";
  html += "</tr></thead><tbody>";

  var totalMarks = 0;

  for (var i = 0; i < questions.length; i++) {
    var q = questions[i];
    var userIdx = userAnswers[i];
    var correctIdx = q.correctIndex;
    var isCorrect = userIdx === correctIdx;
    var marks = isCorrect ? 1 : 0;
    totalMarks += marks;

    var rowClass = isCorrect ? "correct" : "wrong";

    html += '<tr class="' + rowClass + '">';
    html += "<td>" + q.text + "</td>";
    html += "<td>" + q.choices[userIdx] + "</td>";
    html += "<td>" + q.choices[correctIdx] + "</td>";
    html += "<td>" + marks + "</td>";
    html += "</tr>";
  }

  html += "</tbody></table>";
  html += "<p><strong>Total: " + totalMarks + " / " + questions.length + "</strong></p>";

  scoreboard.innerHTML = html;
}

restartBtn.addEventListener("click", function () {
  currentIndex = 0;
  userAnswers = [];
  resultArea.style.display = "none";
  quizArea.style.display = "block";
  progressBar.style.width = "0%";
  showQuestion();
});

showQuestion();
