'use client';

import { useState } from 'react';
import '../styles/todoapp.css';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [activeTab, setActiveTab] = useState('todo'); // 'todo' or 'completed'
  const [searchQuery, setSearchQuery] = useState('');

  // Create a new todo
  const addTodo = () => {
    if (input.trim() === '') {
      alert('Please enter a task');
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
      createdAt: new Date().toLocaleString(),
    };
    setTodos([newTodo, ...todos]);
    setInput('');
  };

  // Update a todo
  const updateTodo = (id, newText) => {
    if (newText.trim() === '') {
      alert('Task cannot be empty');
      return;
    }
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
    setEditId(null);
    setEditValue('');
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Mark todo as complete/incomplete
  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // Filter todos based on tab and search query
  const filteredTodos = todos.filter(todo => {
    const matchesTab = activeTab === 'todo' ? !todo.completed : todo.completed;
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>📝 My To-Do List</h1>
        <p className="todo-stats">
          Active: <span>{activeTodosCount}</span> | Completed: <span>{completedTodosCount}</span>
        </p>
      </div>

      {/* Input Section */}
      <div className="input-section">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="Add a new task..."
          className="todo-input"
        />
        <button onClick={addTodo} className="add-btn">
          Add Task
        </button>
      </div>

      {/* Search Section */}
      <div className="search-section">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="🔍 Search tasks..."
          className="search-input"
        />
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'todo' ? 'active' : ''}`}
          onClick={() => setActiveTab('todo')}
        >
          📋 To Do ({todos.filter(t => !t.completed).length})
        </button>
        <button
          className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          ✅ Completed ({todos.filter(t => t.completed).length})
        </button>
      </div>

      {/* Todo List */}
      <div className="todo-list">
        {filteredTodos.length === 0 ? (
          <div className="empty-state">
            <p>
              {searchQuery
                ? 'No tasks match your search'
                : activeTab === 'todo'
                ? 'No tasks yet. Add one to get started!'
                : 'No completed tasks yet'}
            </p>
          </div>
        ) : (
          filteredTodos.map(todo => (
            <div key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  className="todo-checkbox"
                />
                {editId === todo.id ? (
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        updateTodo(todo.id, editValue);
                      }
                    }}
                    className="edit-input"
                    autoFocus
                  />
                ) : (
                  <div className="todo-text">
                    <span className="task-text">{todo.text}</span>
                    <span className="task-date">{todo.createdAt}</span>
                  </div>
                )}
              </div>

              <div className="todo-actions">
                {editId === todo.id ? (
                  <>
                    <button
                      onClick={() => updateTodo(todo.id, editValue)}
                      className="action-btn save-btn"
                      title="Save"
                    >
                      💾
                    </button>
                    <button
                      onClick={() => {
                        setEditId(null);
                        setEditValue('');
                      }}
                      className="action-btn cancel-btn"
                      title="Cancel"
                    >
                      ❌
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditId(todo.id);
                        setEditValue(todo.text);
                      }}
                      className="action-btn edit-btn"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="action-btn delete-btn"
                      title="Delete"
                    >
                      🗑️
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
