import React, { useState } from "react";

const Note = (props) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(props.title || '');
  const [editText, setEditText] = useState(props.text || '');

  const handleClick = () => {
    if (!isEditing) {
      setIsEditing(true);
    }
  };

  const handleSave = () => {
    props.onUpdate({ title: editTitle, text: editText });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(props.title || '');
    setEditText(props.text || '');
    setIsEditing(false);
  };

  return (
    <div 
      className="note"
      onClick={isEditing ? undefined : handleClick}
    >
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-title"
            placeholder="Title"
          />
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="edit-text"
            placeholder="Take a note..."
          />
          <div className="edit-actions">
            <button onClick={handleSave}>Save</button>
            <button onClick={handleCancel}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <span className="material-icons check-circle">check_circle</span>
          <div className="title">{props.title || 'Untitled'}</div>
          <div className="text">{props.text || 'No additional text'}</div>
          <div className="note-footer">
            <div className="tooltip">
              <span className="material-icons-outlined hover small-icon">add_alert</span>
              <span className="tooltip-text">Remind me</span>
            </div>
            <div className="tooltip">
              <span className="material-icons-outlined hover small-icon">person_add</span>
              <span className="tooltip-text">Collaborator</span>
            </div>
            <div className="tooltip">
              <span className="material-icons-outlined hover small-icon">palette</span>
              <span className="tooltip-text">Change Color</span>
            </div>
            <div className="tooltip">
              <span className="material-icons-outlined hover small-icon">image</span>
              <span className="tooltip-text">Add Image</span>
            </div>
            <div className="tooltip archive">
              <span className="material-icons-outlined hover small-icon">archive</span>
              <span className="tooltip-text">Archive</span>
            </div>
            <div className="tooltip">
              <span className="material-icons-outlined hover small-icon">more_vert</span>
              <span className="tooltip-text">More</span>
            </div>
            <div className="tooltip">
              <span className="material-icons-outlined hover small-icon" onClick={(e) => { e.stopPropagation(); props.onDelete(); }}>delete</span>
              <span className="tooltip-text">Delete</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Note;
