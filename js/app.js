const imageInput = document.getElementById("imageInput");
const categoryInput = document.getElementById("categoryInput");
const existingCategories = document.getElementById("existingCategories");
const uploadBtn = document.getElementById("uploadBtn");
const albumsContainer = document.getElementById("albumsContainer");
const previewBox = document.getElementById("previewBox");
const thankYouMsg = document.getElementById("thankYouMsg");

let albums = {};

imageInput.addEventListener("change", () => {
    previewBox.innerHTML = "";
    if (imageInput.files.length > 0) {
        const img = document.createElement("img");
        img.src = URL.createObjectURL(imageInput.files[0]);
        previewBox.appendChild(img);
    } else {
        previewBox.textContent = "No image selected";
    }
});

uploadBtn.addEventListener("click", () => {
    const files = imageInput.files;
    const newCategory = categoryInput.value.trim();
    const chosenCategory = existingCategories.value;
    const category = newCategory || chosenCategory;

    if (!files.length || !category) {
        alert("Please select an image and enter/choose a category.");
        return;
    }

    if (!albums[category]) {
        albums[category] = [];
        updateCategoryDropdown();
    }

    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
            albums[category].push(reader.result);
            renderAlbums();
        };
        reader.readAsDataURL(file);
    });

    categoryInput.value = "";
    existingCategories.value = "";
    imageInput.value = "";
    previewBox.textContent = "No image selected";

    thankYouMsg.classList.add("show");
    setTimeout(() => {
        thankYouMsg.classList.remove("show");
    }, 2000);
});

function updateCategoryDropdown() {
    existingCategories.innerHTML = `<option value="">Or choose existing category</option>`;
    Object.keys(albums).sort().forEach(cat => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        existingCategories.appendChild(option);
    });
}

function renderAlbums() {
    albumsContainer.innerHTML = "";
    Object.entries(albums).forEach(([category, images]) => {
        const albumDiv = document.createElement("div");
        albumDiv.className = "album";

        const titleDiv = document.createElement("div");
        titleDiv.className = "album-title";
        titleDiv.textContent = category;

        let expanded = false;

        titleDiv.addEventListener("click", () => {
            expanded = !expanded;
            renderAlbumContent();
        });

        const coverDiv = document.createElement("div");
        coverDiv.className = "album-cover";

        const expandedDiv = document.createElement("div");
        expandedDiv.className = "album-expanded";
        expandedDiv.style.display = "none";

        function renderAlbumContent() {
            coverDiv.innerHTML = "";
            expandedDiv.innerHTML = "";

            if (expanded) {
                expandedDiv.style.display = "grid";
                images.forEach((imgSrc, index) => {
                    const imgWrap = document.createElement("div");
                    imgWrap.className = "image-wrapper";

                    const img = document.createElement("img");
                    img.src = imgSrc;

                    const delBtn = document.createElement("button");
                    delBtn.className = "delete-image";
                    delBtn.textContent = "×";
                    delBtn.onclick = () => {
                        albums[category].splice(index, 1);
                        if (albums[category].length === 0) {
                            delete albums[category];
                            updateCategoryDropdown();
                        }
                        renderAlbums();
                    };

                    imgWrap.appendChild(img);
                    imgWrap.appendChild(delBtn);
                    expandedDiv.appendChild(imgWrap);
                });
            } else {
                expandedDiv.style.display = "none";
                images.slice(0, 4).forEach(imgSrc => {
                    const img = document.createElement("img");
                    img.src = imgSrc;
                    coverDiv.appendChild(img);
                });
            }
        }

        renderAlbumContent();

        albumDiv.appendChild(titleDiv);
        albumDiv.appendChild(coverDiv);
        albumDiv.appendChild(expandedDiv);
        albumsContainer.appendChild(albumDiv);
    });
}
