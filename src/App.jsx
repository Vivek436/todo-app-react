// App.jsx
import React, { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import Todo from './Components/Todo';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from localStorage on component mount
  useEffect(() => {
    const loadTodos = () => {
      try {
        const savedTodos = localStorage.getItem('react-todo-app');
        if (savedTodos) {
          const parsedTodos = JSON.parse(savedTodos);
          if (Array.isArray(parsedTodos)) {
            setTodos(parsedTodos);
          }
        }
      } catch (error) {
        console.error('Error loading todos:', error);
        setTodos([]);
      } finally {
        setIsLoaded(true);
      }
    };

    loadTodos();
  }, []);

  // Save todos to localStorage whenever todos change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('react-todo-app', JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now() + Math.random(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setTodos(prevTodos => [newTodo, ...prevTodos]);
  };

  const deleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id, newText) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos(prevTodos => prevTodos.filter(todo => !todo.completed));
  };

  const clearAll = () => {
    if (window.confirm('Are you sure you want to delete ALL todos?')) {
      setTodos([]);
    }
  };

  if (!isLoaded) {
    return (
      <div className="app">
        <Navbar todoCount={0} />
        <div className="container">
          <div className="loading-state">
            <div className="loading-spinner">⏳</div>
            <p>Loading your todos...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar todoCount={todos.length} />
      <div className="container">
        <Todo
          todos={todos}
          addTodo={addTodo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
          editTodo={editTodo}
          clearCompleted={clearCompleted}
          clearAll={clearAll}
        />
      </div>
    </div>
  );
}

export default App;