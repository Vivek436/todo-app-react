// components/Todo.jsx
import React, { useState } from 'react';
import './Todo.css';

const Todo = ({ 
  todos, 
  addTodo, 
  deleteTodo, 
  toggleTodo, 
  editTodo, 
  clearCompleted, 
  clearAll 
}) => {
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTodo(inputValue);
      setInputValue('');
    }
  };

  const startEditing = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      editTodo(id, editText);
      setEditingId(null);
      setEditText('');
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const handleKeyPress = (e, id) => {
    if (e.key === 'Enter') {
      saveEdit(id);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h2>My Todos</h2>
        <div className="todo-stats">
          <span className="stat total">
            Total: <strong>{totalCount}</strong>
          </span>
          <span className="stat completed">
            Done: <strong>{completedCount}</strong>
          </span>
          <span className="stat pending">
            Left: <strong>{totalCount - completedCount}</strong>
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?..."
          className="todo-input"
          maxLength={100}
        />
        <button 
          type="submit" 
          className="add-btn" 
          disabled={!inputValue.trim()}
        >
          Add Todo
        </button>
      </form>

      {todos.length > 0 && (
        <div className="action-buttons">
          <button 
            onClick={clearCompleted}
            className="clear-completed-btn"
            disabled={completedCount === 0}
          >
            Clear Completed ({completedCount})
          </button>
          <button 
            onClick={clearAll}
            className="clear-all-btn"
          >
            Clear All
          </button>
        </div>
      )}

      <div className="todo-list">
        {todos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <p>No todos yet. Add one above!</p>
          </div>
        ) : (
          todos.map(todo => (
            <div
              key={todo.id}
              className={`todo-item ${todo.completed ? 'completed' : ''} ${editingId === todo.id ? 'editing' : ''}`}
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className="todo-checkbox"
              />
              
              {editingId === todo.id ? (
                <div className="edit-container">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => handleKeyPress(e, todo.id)}
                    className="edit-input"
                    autoFocus
                    maxLength={100}
                  />
                  <div className="edit-actions">
                    <button
                      onClick={() => saveEdit(todo.id)}
                      className="save-btn"
                      disabled={!editText.trim()}
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="cancel-btn"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="todo-content">
                    <span className="todo-text">{todo.text}</span>
                    <div className="todo-meta">
                      <span className="todo-date">{todo.createdAt}</span>
                    </div>
                  </div>
                  <div className="todo-actions">
                    <button
                      onClick={() => startEditing(todo)}
                      className="edit-btn"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Delete this todo?')) {
                          deleteTodo(todo.id);
                        }
                      }}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Todo;