import React, { useState } from "react";
import ImageUploader from "./components/ImageUploader";
import CategoryFolder from "./components/CategoryFolder";
import ImageModal from "./components/ImageModal";
import ThankYouMessage from "./components/ThankYouMessage";
import "./App.css";

function App() {
  const [categories, setCategories] = useState({});
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [modalImage, setModalImage] = useState(null);
  const [thankYou, setThankYou] = useState(false);

  const handleUpload = (file, categoryName) => {
    if (!file || !categoryName) return;

    setCategories((prev) => {
      const updated = { ...prev };
      if (!updated[categoryName]) {
        updated[categoryName] = [];
      }
      updated[categoryName].push({
        id: Date.now(),
        src: URL.createObjectURL(file),
        name: file.name,
      });
      return updated;
    });

    setThankYou(true);
    setTimeout(() => setThankYou(false), 2000);
  };

  const handleDeleteImage = (categoryName, id) => {
    setCategories((prev) => {
      const updated = { ...prev };
      updated[categoryName] = updated[categoryName].filter((img) => img.id !== id);
      return updated;
    });
  };

  const handleRenameFolder = (oldName, newName) => {
    if (!newName.trim() || oldName === newName) return;
    setCategories((prev) => {
      const updated = { ...prev };
      updated[newName] = updated[oldName];
      delete updated[oldName];
      return updated;
    });
  };

  const handleDeleteFolder = (categoryName) => {
    setCategories((prev) => {
      const updated = { ...prev };
      delete updated[categoryName];
      return updated;
    });
  };

  return (
    <div className="app-container">
      <h1>Photo Categorizer</h1>
      <ImageUploader categories={Object.keys(categories)} onUpload={handleUpload} />
      {thankYou && <ThankYouMessage />}
      <div className="folders-container">
        {Object.keys(categories)
          .sort((a, b) => a.localeCompare(b))
          .map((category) => (
            <CategoryFolder
              key={category}
              name={category}
              images={categories[category]}
              onOpen={() => setSelectedFolder(category)}
              onRename={(newName) => handleRenameFolder(category, newName)}
              onDelete={() => handleDeleteFolder(category)}
            />
          ))}
      </div>

      {selectedFolder && (
        <ImageModal
          category={selectedFolder}
          images={categories[selectedFolder]}
          onClose={() => setSelectedFolder(null)}
          onDeleteImage={(id) => handleDeleteImage(selectedFolder, id)}
        />
      )}
    </div>
  );
}

export default App;
