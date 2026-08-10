import React from "react";
import "./TaskFilter.css";

function TaskFilter({ filter, onFilterChange }) {
  return (
    <div className="task-filter">
      <input
        type="text"
        className="task-filter__input"
        placeholder="Buscar tareas..."
        value={filter}
        onChange={(e) => onFilterChange(e.target.value)}
      />
    </div>
  );
}

export default TaskFilter;
