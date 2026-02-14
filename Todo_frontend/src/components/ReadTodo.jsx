import React from "react";
import UpdateTodo from "./UpdateTodo";
import DeleteTodo from "./DeleteTodo";

const ReadTodos = ({ todos, refresh }) => {
  return (
    <section className="card">
      <div className="card-header">
        <div className="card-accent"></div>
        <h2 className="card-title">📋 Task List</h2>
        <span className="task-counter">
          {todos.length} {todos.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      {todos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg className="icon" viewBox="0 0 24 24">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="empty-text">🎯 No tasks yet. Create your first task above!</p>
        </div>
      ) : (
        <div className="todo-list">
          {todos.map((todo) => (
            <div key={todo.id} className="todo-item">
              <div className="todo-header">
                <div className="todo-content">
                  <h3 className={`todo-title ${todo.completed ? 'completed' : ''}`}>
                    {todo.title}
                  </h3>
                  
                  {todo.description && (
                    <p className={`todo-description ${todo.completed ? 'completed' : ''}`}>
                      {todo.description}
                    </p>
                  )}

                  <div className="todo-meta">
                    <span className={`status-badge ${todo.completed ? 'completed' : 'pending'}`}>
                      {todo.completed ? '✅ Completed' : '⏳ Pending'}
                    </span>
                  </div>
                </div>

                <div className="todo-actions">
                  <UpdateTodo todo={todo} refresh={refresh} />
                  <DeleteTodo id={todo.id} refresh={refresh} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ReadTodos;
