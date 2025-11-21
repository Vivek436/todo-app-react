// components/Navbar.jsx
import React from 'react';
import './Navbar.css';

const Navbar = ({ todoCount }) => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <h1 className="nav-logo">
          📝 Todo App
        </h1>
        <div className="nav-info">
          <span className="todo-count">Todos: {todoCount}</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;