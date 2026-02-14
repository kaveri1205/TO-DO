import React from "react";
import TodoService from "../services/TodoService";

const UpdateTodo = ({ todo, refresh }) => {
  const toggleStatus = async () => {
    try {
      await TodoService.update(todo.id, {
        title: todo.title,
        description: todo.description,
        completed: !todo.completed
      });

      refresh();
    } catch (error) {
      console.error("Error updating todo:", error);
      alert("Failed to update todo. Please check your backend connection.");
    }
  };

  return (
    <button onClick={toggleStatus} className={`btn ${todo.completed ? 'btn-warning' : 'btn-success'}`}>
      {todo.completed ? (
        <>
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Reopen
        </>
      ) : (
        <>
          <svg className="icon" viewBox="0 0 24 24">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Complete
        </>
      )}
    </button>
  );
};

export default UpdateTodo;
