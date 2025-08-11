import React from "react";
import "../styles/ImageModal.css";

function ImageModal({ category, images, onClose, onDeleteImage }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2>{category}</h2>
        <button className="close-btn" onClick={onClose}>✖</button>
        <div className="image-grid">
          {images.map((img) => (
            <div key={img.id} className="image-card">
              <img src={img.src} alt={img.name} />
              <p>{img.name}</p>
              <button onClick={() => onDeleteImage(img.id)}>🗑️ Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageModal;
