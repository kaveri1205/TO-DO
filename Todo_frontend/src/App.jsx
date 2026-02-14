import React, { useEffect, useState } from "react";
import CreateTodo from "./components/CreateTodo";
import ReadTodos from "./components/ReadTodo";
import TodoService from "./services/TodoService";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });

  const fetchTodos = async () => {
    try {
      const response = await TodoService.getAll();
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
      // Don't show alert on initial load, just log the error
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  useEffect(() => {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const pending = total - completed;
    setStats({ total, completed, pending });
  }, [todos]);

  const filteredTodos = todos.filter(todo => {
    const matchesFilter = filter === 'all' || 
      (filter === 'completed' && todo.completed) || 
      (filter === 'pending' && !todo.completed);
    const matchesSearch = todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      todo.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">Spring Boot + React Todo</h1>
          <p className="app-subtitle">Organize your tasks with style</p>
          
          <div className="stats-container">
            <div className="stat-card">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">Total Tasks</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{stats.completed}</span>
              <span className="stat-label">Completed</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">{stats.pending}</span>
              <span className="stat-label">Pending</span>
            </div>
          </div>
        </header>

        <div className="controls-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="🔍 Search todos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <div className="filter-container">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button 
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed
            </button>
          </div>
        </div>
        
        <main>
          <CreateTodo refresh={fetchTodos} />
          <ReadTodos todos={filteredTodos} refresh={fetchTodos} />
        </main>
      </div>
    </div>
  );
};

export default App;
