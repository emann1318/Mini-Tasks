
var galleryData = [
  {
    imageURL: "https://i.pinimg.com/736x/f1/62/84/f16284aaf2f2d3d19b892786ee2974cf.jpg",
    title: "Forest Path",
    category: "Nature",
    description: "A quiet walk through green trees."
  },
  {
    imageURL: "https://i.pinimg.com/736x/c8/d4/26/c8d4268f93b2e49a36574202858261a7.jpg",
    title: "Mountain Lake",
    category: "Nature",
    description: "Clear water and mountains in the distance."
  },
  {
    imageURL: "https://i.pinimg.com/1200x/70/79/f4/7079f4e079fabda163c5e592d3c1d065.jpg",
    title: "City Tower",
    category: "Architecture",
    description: "A tall building in the city center."
  },
  {
    imageURL: "https://i.pinimg.com/736x/a3/ac/f4/a3acf456fead04a2e2285c60dd67ecdd.jpg",
    title: "Old Bridge",
    category: "Architecture",
    description: "Stone bridge over a river."
  },
  {
    imageURL: "https://i.pinimg.com/1200x/ba/fc/14/bafc14f59986d70708430073616da4d2.jpg",
    title: "Bird",
    category: "Animals",
    description: "A small bird on a branch."
  },
  {
    imageURL: "https://i.pinimg.com/736x/90/54/c9/9054c9d1c125fe8d48b457694d325003.jpg",
    title: "Cat",
    category: "Animals",
    description: "A friendly cat resting."
  }
];

var galleryDiv = document.getElementById("gallery");
var modal = document.getElementById("modal");
var modalImg = document.getElementById("modalImg");
var modalTitle = document.getElementById("modalTitle");
var modalDesc = document.getElementById("modalDesc");
var closeModal = document.getElementById("closeModal");
var filterButtons = document.getElementById("filterButtons");

// Build gallery from the array
function buildGallery() {
  galleryDiv.innerHTML = "";

  for (var i = 0; i < galleryData.length; i++) {
    var item = galleryData[i];

    var box = document.createElement("div");
    box.className = "gallery-item";
    box.dataset.category = item.category;
    box.dataset.index = i;

    var img = document.createElement("img");
    img.src = item.imageURL;
    img.alt = item.title;
    img.loading = "lazy";
    img.onerror = function () {
      this.onerror = null;
      this.src =
        "https://placehold.co/400x300/999999/ffffff?text=No+image";
    };

    var cap = document.createElement("p");
    cap.textContent = item.title;
    cap.className = "title";

    box.appendChild(img);
    box.appendChild(cap);
    galleryDiv.appendChild(box);
  }

  buildFilters(); // 🔥 important
}

// Event delegation: one listener on the gallery parent
galleryDiv.addEventListener("click", function (e) {
  var target = e.target;
  var item = target.closest(".gallery-item");
  if (!item) return;

  var idx = parseInt(item.dataset.index, 10);
  var data = galleryData[idx];

  modalImg.src = data.imageURL;
  modalImg.alt = data.title;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;

  modal.classList.add("open");
});

function hideModal() {
  modal.classList.remove("open");
}

closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    hideModal();
  }
});

// Filter buttons
function buildFilters() {
  filterButtons.innerHTML = "";

  var categories = ["all"];

  for (var i = 0; i < galleryData.length; i++) {
    var cat = galleryData[i].category;
    if (!categories.includes(cat)) {
      categories.push(cat);
    }
  }

  for (var j = 0; j < categories.length; j++) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.filter = categories[j];
    btn.className = "filter-btn";

    if (categories[j] === "all") {
      btn.textContent = "All";
      btn.classList.add("active");
    } else {
      btn.textContent = categories[j];
    }

    filterButtons.appendChild(btn);
  }
}

//Image Addition form
var form = document.getElementById("addImageForm");

function normalizeImageUrl(url) {
  url = url.trim();
  if (url === "") return url;
  if (
    url.indexOf("http://") === 0 ||
    url.indexOf("https://") === 0 ||
    url.indexOf("data:") === 0 ||
    url.indexOf("/") === 0
  ) {
    return url;
  }
  if (url.indexOf("//") === 0) {
    return "https:" + url;
  }
  return "https://" + url;
}

function showAllFilter() {
  var buttons = filterButtons.querySelectorAll(".filter-btn");
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].classList.remove("active");
    if (buttons[b].dataset.filter === "all") {
      buttons[b].classList.add("active");
    }
  }
  var items = galleryDiv.querySelectorAll(".gallery-item");
  for (var i = 0; i < items.length; i++) {
    items[i].classList.remove("hidden");
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop page reload

  var url = normalizeImageUrl(document.getElementById("imgURL").value);
  var title = document.getElementById("imgTitle").value.trim();
  var category = document.getElementById("imgCategory").value;
  var desc = document.getElementById("imgDesc").value.trim();

  if (url === "") {
    alert("Please enter an image address.");
    return;
  }

  if (category === "") {
    alert("Please select a category.");
    return;
  }

  var newImage = {
    imageURL: url,
    title: title,
    category: category,
    description: desc
  };

  galleryData.push(newImage);
  buildGallery();
  showAllFilter();

  form.reset();
});


filterButtons.addEventListener("click", function (e) {
  if (e.target.tagName !== "BUTTON") return;

  var filter = e.target.dataset.filter;
  var buttons = filterButtons.querySelectorAll(".filter-btn");
  for (var b = 0; b < buttons.length; b++) {
    buttons[b].classList.remove("active");
  }
  e.target.classList.add("active");

  var items = galleryDiv.querySelectorAll(".gallery-item");
  for (var i = 0; i < items.length; i++) {
    var el = items[i];
    if (filter === "all") {
      el.classList.remove("hidden");
    } else if (el.dataset.category === filter) {
      el.classList.remove("hidden");
    } else {
      el.classList.add("hidden");
    }
  }
});

buildGallery();