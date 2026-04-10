
var students = [
  {
    name: "Ali Khan",
    courses: [
      { name: "Math", score: 72 },
      { name: "Database", score: 45 }
    ]
  },
  {
    name: "Sara Ahmed",
    courses: [
      { name: "Physics", score: 88 },
      { name: "Networks", score: 91 }
    ]
  },
  {

    name: "Omar Ali",
    courses: [
      { name: "Web Dev", score: 40 },
      { name: "Database", score: 55 }
    ]
  }
];

var expanded = {}; // keep track of which student is expanded
var searchText = "";

function averageScore(courses) {
  if (courses.length === 0) return 0;
  var sum = 0;
  for (var i = 0; i < courses.length; i++) {
    sum += courses[i].score;
  }
  return Math.round(sum / courses.length);
}

function matchesSearch(student, q) {
  if (q === "") return true;
  var lower = q.toLowerCase();

  if (student.name.toLowerCase().indexOf(lower) !== -1) return true;

  for (var i = 0; i < student.courses.length; i++) {
    if (student.courses[i].name.toLowerCase().indexOf(lower) !== -1) {
      return true;
    }
  }

  return false;
}

function renderTable() {
  var tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  for (var i = 0; i < students.length; i++) {
    var s = students[i];

    if (!matchesSearch(s, searchText)) {
      continue;
    }

    if (expanded[s.id] === undefined) {
      expanded[s.id] = true;
    }

    // Main student row
    var trStudent = document.createElement("tr");
    trStudent.className = "student-row";

    var tdName = document.createElement("td");
    var tdCourse = document.createElement("td");
    var tdScore = document.createElement("td");

    // Toggle inside the name cell (so we still have only 3 columns)
    var toggle = document.createElement("span");
    toggle.className = "toggle-btn";
    toggle.dataset.studentId = s.id;
    toggle.textContent = expanded[s.id] ? "▼" : "▶";

    tdName.appendChild(toggle);
    tdName.appendChild(document.createTextNode(s.name));

    tdCourse.textContent = "Courses (" + s.courses.length + ")";

    var avg = averageScore(s.courses);
    tdScore.textContent = avg;
    if (avg < 50) {
      tdScore.classList.add("score-bad");
    }

    trStudent.appendChild(tdName);
    trStudent.appendChild(tdCourse);
    trStudent.appendChild(tdScore);
    tbody.appendChild(trStudent);

    // Course rows (one row per course)
    for (var c = 0; c < s.courses.length; c++) {
      var course = s.courses[c];

      var trCourse = document.createElement("tr");
      trCourse.className = "course-row";
      trCourse.dataset.studentId = s.id;

      if (!expanded[s.id]) {
        trCourse.classList.add("hidden-row");
      }

      var cName = document.createElement("td");
      var cCourse = document.createElement("td");
      var cScore = document.createElement("td");

      cName.textContent = ""; // keep name column empty for course rows
      cCourse.textContent = course.name;
      cScore.textContent = course.score;

      if (course.score < 50) {
        cScore.classList.add("score-bad");
      }

      trCourse.appendChild(cName);
      trCourse.appendChild(cCourse);
      trCourse.appendChild(cScore);
      tbody.appendChild(trCourse);
    }
  }
}

// Search
document.getElementById("searchBox").addEventListener("input", function () {
  searchText = this.value.trim();
  renderTable();
});

// Toggle (event delegation)
document.getElementById("tableBody").addEventListener("click", function (e) {
  if (!e.target.classList.contains("toggle-btn")) return;

  var sid = e.target.dataset.studentId;
  expanded[sid] = !expanded[sid];


  e.target.textContent = expanded[sid] ? "▼" : "▶";

  renderTable();
});

renderTable();