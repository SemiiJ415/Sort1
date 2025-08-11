import React, { useState } from "react";
import "../styles/CategoryFolder.css";

function CategoryFolder({ name, images, onOpen, onRename, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(name);

  const handleRenameSubmit = () => {
    if (newName.trim()) {
      onRename(newName);
      setEditing(false);
    }
  };

  return (
    <div className="folder">
      {editing ? (
        <div className="folder-edit">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={handleRenameSubmit}
            autoFocus
          />
        </div>
      ) : (
        <div className="folder-header">
          <h3 onClick={onOpen}>{name}</h3>
          <div className="folder-actions">
            <button onClick={() => setEditing(true)}>✏️</button>
            <button onClick={onDelete}>🗑️</button>
          </div>
        </div>
      )}
      <p>{images.length} image(s)</p>
    </div>
  );
}

export default CategoryFolder;
