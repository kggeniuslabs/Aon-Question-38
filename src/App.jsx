import React, { useState } from "react";
import "./App.css";

function App() {
  const maxLimit = 200;
  const warningLimit = 180;

  const [text, setText] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("General");

  const handleChange = (e) => {
    let value = e.target.value;

    if (value.length > maxLimit) {
      value = value.slice(0, maxLimit);
    }

    setText(value);
  };

  const remaining = maxLimit - text.length;
  const progress = (text.length / maxLimit) * 100;

  let statusClass = "normal";
  let statusMessage = "You have plenty of space left.";

  if (text.length >= warningLimit && text.length < maxLimit) {
    statusClass = "warning";
    statusMessage = "You are getting close to the limit.";
  }

  if (text.length === maxLimit) {
    statusClass = "danger";
    statusMessage = "Character limit reached.";
  }

  return (
    <div className="app-shell">
      <div className="card">
        <div className="card-header">
          <span className="badge">Live Demo</span>
          <h1>Character Counter</h1>
          <p>
            A simple and beginner-friendly text area with a live counter,
            warning state, and clean layout.
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            placeholder="Enter a short title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>General</option>
              <option>Feedback</option>
              <option>Note</option>
              <option>Message</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <div className={`status-pill ${statusClass}`}>
              {text.length === 0
                ? "Start typing"
                : text.length === maxLimit
                ? "Full"
                : "Active"}
            </div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">Your Text</label>
          <textarea
            id="message"
            value={text}
            onChange={handleChange}
            placeholder="Type your message here..."
          />
        </div>

        <div className="progress-wrap">
          <div className="progress-top">
            <span className={`counter ${statusClass}`}>
              {text.length} / {maxLimit}
            </span>
            <span className="remaining">{remaining} left</span>
          </div>

          <div className="progress-bar">
            <div
              className={`progress-fill ${statusClass}`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <p className={`helper-text ${statusClass}`}>{statusMessage}</p>

        <div className="preview-box">
          <h3>Preview</h3>
          <p><strong>Title:</strong> {title || "Untitled"}</p>
          <p><strong>Category:</strong> {category}</p>
          <p>
            <strong>Text:</strong>{" "}
            {text || "Your typed message will appear here..."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;