var tasks = [];
var nextId = 1;
var STORAGE_KEY = "kanbanTasks";

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  var raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      tasks = JSON.parse(raw);
      for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id >= nextId) {
          nextId = tasks[i].id + 1;
        }
      }
    } catch (e) {
      tasks = [];
    }
  }
}

function makeTaskCard(task) {
  var card = document.createElement("div");
  card.className = "task-card priority-" + task.priority;
  card.draggable = true;
  card.dataset.taskId = task.id;

  var title = document.createElement("div");
  title.textContent = task.title;

  var badge = document.createElement("small");
  badge.textContent = " (" + task.priority + ")";
  title.appendChild(badge);

  var delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    deleteTask(task.id);
  });

  card.appendChild(title);
  card.appendChild(delBtn);

  card.addEventListener("dragstart", function (e) {
    e.dataTransfer.setData("text/plain", String(task.id));
    e.dataTransfer.effectAllowed = "move";
  });

  return card;
}

function deleteTask(id) {
  var newList = [];
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id !== id) {
      newList.push(tasks[i]);
    }
  }
  tasks = newList;
  saveTasks();
  renderBoard();
}

function renderBoard() {
  var todoList = document.getElementById("list-todo");
  var progList = document.getElementById("list-progress");
  var doneList = document.getElementById("list-done");

  todoList.innerHTML = "";
  progList.innerHTML = "";
  doneList.innerHTML = "";

  for (var i = 0; i < tasks.length; i++) {
    var t = tasks[i];
    var card = makeTaskCard(t);
    if (t.column === "todo") {
      todoList.appendChild(card);
    } else if (t.column === "progress") {
      progList.appendChild(card);
    } else if (t.column === "done") {
      doneList.appendChild(card);
    }
  }
}

function findTask(id) {
  for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].id === id) {
      return tasks[i];
    }
  }
  return null;
}

document.getElementById("addBtn").addEventListener("click", function () {
  var titleInput = document.getElementById("taskTitle");
  var priSelect = document.getElementById("taskPriority");
  var title = titleInput.value.trim();
  if (title === "") {
    alert("Please enter a title.");
    return;
  }

  tasks.push({
    id: nextId,
    title: title,
    priority: priSelect.value,
    column: "todo"
  });
  nextId++;
  titleInput.value = "";
  saveTasks();
  renderBoard();
});

function setupDropZone(listEl, columnName) {
  listEl.addEventListener("dragover", function (e) {
    e.preventDefault();
    listEl.classList.add("drag-over");
  });

  listEl.addEventListener("dragleave", function () {
    listEl.classList.remove("drag-over");
  });

  listEl.addEventListener("drop", function (e) {
    e.preventDefault();
    listEl.classList.remove("drag-over");
    var id = parseInt(e.dataTransfer.getData("text/plain"), 10);
    var task = findTask(id);
    if (task) {
      task.column = columnName;
      saveTasks();
      renderBoard();
    }
  });
}

setupDropZone(document.getElementById("list-todo"), "todo");
setupDropZone(document.getElementById("list-progress"), "progress");
setupDropZone(document.getElementById("list-done"), "done");

loadTasks();

if (tasks.length === 0) {
  tasks.push({
    id: nextId,
    title: "Exam prep",
    priority: "high",
    column: "todo"
  });
  nextId++;
  tasks.push({
    id: nextId,
    title: "Read lab notes",
    priority: "medium",
    column: "todo"
  });
  nextId++;
  saveTasks();
}

renderBoard();
