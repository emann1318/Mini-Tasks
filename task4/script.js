var tableWrap = document.getElementById("tableWrap");
var rowsInput = document.getElementById("rowsInput");
var colsInput = document.getElementById("colsInput");
var genBtn = document.getElementById("genBtn");
var errorMsg = document.getElementById("errorMsg");

function clearTable() {
  tableWrap.innerHTML = "";
}

function isValidNumber(n) {
  return !isNaN(n) && n === Math.floor(n);
}

function addCellHoverHandlers(cell) {
  cell.addEventListener("mouseenter", function () {
    cell.style.backgroundColor = "#fff9c4";
    cell.style.fontWeight = "bold";
  });
  cell.addEventListener("mouseleave", function () {
    cell.style.fontWeight = "normal";
    var tr = cell.parentNode;
    if (tr.classList.contains("row-even")) {
      cell.style.backgroundColor = "#e8e8e8";
    } else {
      cell.style.backgroundColor = "#ffffff";
    }
  });
}

genBtn.addEventListener("click", function () {
  errorMsg.textContent = "";

  var rows = parseInt(rowsInput.value, 10);
  var cols = parseInt(colsInput.value, 10);

  if (!isValidNumber(rows) || !isValidNumber(cols)) {
    errorMsg.textContent = "Please enter whole numbers only.";
    return;
  }

  if (rows < 1 || cols < 1) {
    errorMsg.textContent = "Rows and columns must be at least 1.";
    return;
  }

  if (rows > 30 || cols > 10) {
    errorMsg.textContent = "Rows max 30, columns max 10.";
    return;
  }

  clearTable();

  var table = document.createElement("table");
  var tbody = document.createElement("tbody");

  for (var r = 1; r <= rows; r++) {
    var tr = document.createElement("tr");
    if (r % 2 === 0) {
      tr.className = "row-even";
    } else {
      tr.className = "row-odd";
    }

    for (var c = 1; c <= cols; c++) {
      var td = document.createElement("td");
      td.textContent = "(" + r + ", " + c + ")";
      addCellHoverHandlers(td);
      tr.appendChild(td);
    }

    tbody.appendChild(tr);
  }

  table.appendChild(tbody);
  tableWrap.appendChild(table);
});
