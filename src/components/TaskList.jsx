import React from "react";
import "./TaskList.css";

const TaskList = ({ tasks, onToggleComplete, onDelete }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p>No hay tareas disponibles.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`task-card ${task.completed ? "completed" : ""}`}
        >
          <div className="task-info">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
          </div>

          <div className="task-actions">
            <button
              className="btn btn-complete"
              onClick={() => onToggleComplete(task.id)}
            >
              {task.completed ? "Deshacer" : "Completar"}
            </button>

            <button
              className="btn btn-delete"
              onClick={() => onDelete(task.id)}
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;