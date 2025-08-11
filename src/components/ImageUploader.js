import React, { useState } from "react";
import "../styles/ImageUploader.css";

function ImageUploader({ categories, onUpload }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [categoryName, setCategoryName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile || !categoryName.trim()) return;
    onUpload(selectedFile, categoryName.trim());
    setSelectedFile(null);
    setCategoryName("");
  };

  return (
    <form className="uploader" onSubmit={handleSubmit}>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setSelectedFile(e.target.files[0])}
      />
      <input
        type="text"
        placeholder="Enter or select category"
        list="category-list"
        value={categoryName}
        onChange={(e) => setCategoryName(e.target.value)}
      />
      <datalist id="category-list">
        {categories.map((cat) => (
          <option key={cat} value={cat} />
        ))}
      </datalist>
      <button type="submit">Upload</button>
    </form>
  );
}

export default ImageUploader;
