import React, { useState } from "react";
import TodoService from "../services/TodoService";

const CreateTodo = ({ refresh }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await TodoService.create({
        title: title,
        description: description,
        completed: false
      });

      setTitle("");
      setDescription("");
      refresh();
    } catch (error) {
      console.error("Error creating todo:", error);
      alert("Failed to create todo. Please check your backend connection.");
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <div className="card-accent"></div>
        <h2 className="card-title">✨ Create New Task</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            📝 Task Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            📋 Description
          </label>
          <textarea
            id="description"
            placeholder="Add more details about this task..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            className="form-textarea"
          />
        </div>

        <button type="submit" className="btn btn-primary">
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M12 4v16m8-8H4" />
          </svg>
          Create Task
        </button>
      </form>
    </section>
  );
};

export default CreateTodo;
