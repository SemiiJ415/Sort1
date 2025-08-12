const imageUpload = document.getElementById("imageUpload");
const categoryNameInput = document.getElementById("categoryName");
const categorySelect = document.getElementById("categorySelect");
const uploadBtn = document.getElementById("uploadBtn");
const categoryList = document.getElementById("categoryList");
const previewBox = document.getElementById("previewBox");
const thankYouMessage = document.getElementById("thankYouMessage");

let categories = {};

imageUpload.addEventListener("change", () => {
  const file = imageUpload.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = e => {
      previewBox.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
    };
    reader.readAsDataURL(file);
  }
});

uploadBtn.addEventListener("click", () => {
  const file = imageUpload.files[0];
  if (!file) return alert("Please select an image");

  const reader = new FileReader();
  reader.onload = e => {
    let category = categoryNameInput.value || categorySelect.value;
    if (!category) return alert("Please enter or select a category");

    if (!categories[category]) categories[category] = [];
    categories[category].push(e.target.result);

    categoryNameInput.value = "";
    imageUpload.value = "";
    previewBox.innerHTML = "<p>No image selected</p>";

    updateCategorySelect();
    renderCategories();

    thankYouMessage.classList.remove("hidden");
    thankYouMessage.classList.add("visible");
    setTimeout(() => {
      thankYouMessage.classList.remove("visible");
      thankYouMessage.classList.add("hidden");
    }, 2000);
  };
  reader.readAsDataURL(file);
});

function updateCategorySelect() {
  categorySelect.innerHTML = `<option value="">-- Or choose existing category --</option>`;
  Object.keys(categories).sort().forEach(cat => {
    categorySelect.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

function renderCategories() {
  categoryList.innerHTML = "";
  Object.keys(categories).sort().forEach(cat => {
    const categoryDiv = document.createElement("div");
    categoryDiv.classList.add("category");

    categoryDiv.innerHTML = `
      <h3>
        <span class="folder-title">${cat}</span>
        <span>
          <button onclick="renameCategory('${cat}')">✏️</button>
          <button onclick="deleteCategory('${cat}')">🗑️</button>
        </span>
      </h3>
      <div class="image-list">
        ${categories[cat].map((img, idx) => `
          <div class="image-item">
            <img src="${img}" alt="Image">
            <button class="delete-img-btn" onclick="deleteImage('${cat}', ${idx})">X</button>
          </div>
        `).join("")}
      </div>
    `;

    categoryList.appendChild(categoryDiv);
  });
}

function deleteCategory(name) {
  delete categories[name];
  updateCategorySelect();
  renderCategories();
}

function renameCategory(oldName) {
  const newName = prompt("Enter new category name:", oldName);
  if (newName && newName !== oldName) {
    categories[newName] = categories[oldName];
    delete categories[oldName];
    updateCategorySelect();
    renderCategories();
  }
}

function deleteImage(category, index) {
  categories[category].splice(index, 1);
  renderCategories();
}
