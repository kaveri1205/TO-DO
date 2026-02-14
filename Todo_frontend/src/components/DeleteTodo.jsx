import React from "react";
import TodoService from "../services/TodoService";

const DeleteTodo = ({ id, refresh }) => {
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await TodoService.remove(id);
        refresh();
      } catch (error) {
        console.error("Error deleting todo:", error);
        alert("Failed to delete todo. Please check your backend connection.");
      }
    }
  };

  return (
    <button onClick={handleDelete} className="btn btn-danger">
      <svg className="icon" viewBox="0 0 24 24">
        <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
      </svg>
      Delete
    </button>
  );
};

export default DeleteTodo;
