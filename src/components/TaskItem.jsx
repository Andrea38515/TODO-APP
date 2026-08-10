import React from "react";
import "./TaskItem.css";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <div className="task-content">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />

        <span className="task-title">
          {task.title}
        </span>
      </div>

      <button
        className="delete-btn"
        onClick={() => onDelete(task.id)}
      >
        Eliminar
      </button>
    </div>
  );
}

export default TaskItem;