import React from "react";

function TodoItem({ todo, toggleComplete, deleteTask }) {
  return (
    <div className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
      />
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "#999" : "#333",
        }}
      >
        {todo.text}
      </span>
      <button className="delete-btn" onClick={() => deleteTask(todo.id)}>
        ❌
      </button>
    </div>
  );
}

export default TodoItem;
