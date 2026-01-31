import React, { useState } from "react";
import "./Form.css";

const Form = (props) => {
  const [isActive, setIsActive] = useState(false);
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  const handleInactiveClick = () => {
    setIsActive(true);
  };

  const handleClose = () => {
    setIsActive(false);
    setTitle("");
    setText("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() || text.trim()) {
      props.addNote({ title: title.trim(), text: text.trim() });
      handleClose();
    }
  };

  return (
    <div>
      {!isActive && (
        <div className="form-container inactive-form" onClick={handleInactiveClick}>
          <form>
            <input className="note-text" type="text" placeholder="Take a note..." readOnly />
            <div className="form-actions">
              <div className="tooltip">
                <span className="material-icons-outlined hover">check_box</span>
                <span className="tooltip-text">New List</span>
              </div>
              <div className="tooltip">
                <span className="material-icons-outlined hover">brush</span>
                <span className="tooltip-text">New Drawing</span>
              </div>
              <div className="tooltip">
                <span className="material-icons-outlined hover">image</span>
                <span className="tooltip-text">New Image</span>
              </div>
            </div>
          </form>
        </div>
      )}

      {isActive && (
        <div className="form-container active-form">
          <form className="form" onSubmit={handleSubmit}>
            <input
              id="note-title"
              type="text"
              className="note-title"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              id="note-text"
              className="note-text"
              type="text"
              placeholder="Take a note..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="form-actions">
              <div className="icons">
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    add_alert
                  </span>
                  <span className="tooltip-text">Remind me</span>
                </div>
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    person_add
                  </span>
                  <span className="tooltip-text">Collaborator</span>
                </div>
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    palette
                  </span>
                  <span className="tooltip-text">Change Color</span>
                </div>
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    image
                  </span>
                  <span className="tooltip-text">Add Image</span>
                </div>
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    archive
                  </span>
                  <span className="tooltip-text">Archive</span>
                </div>
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    more_vert
                  </span>
                  <span className="tooltip-text">More</span>
                </div>
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    undo
                  </span>
                  <span className="tooltip-text">Undo</span>
                </div>
                <div className="tooltip">
                  <span className="material-icons-outlined hover small-icon">
                    redo
                  </span>
                  <span className="tooltip-text">Redo</span>
                </div>
              </div>
              <div>
                <button type="submit" className="save-btn">Save</button>
                <button type="button" className="close-btn" onClick={handleClose}>Close</button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Form;
