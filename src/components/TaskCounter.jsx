import React from "react";
import "./TaskCounter.css";

function TaskCounter({ completed, total }) {
  return (
    <div className="task-counter">
      <h2 className="task-counter__title">
        Has completado <span>{completed}</span> de <span>{total}</span> tareas
      </h2>

      <div className="task-counter__progress">
        <div
          className="task-counter__progress-bar"
          style={{
            width: `${total > 0 ? (completed / total) * 100 : 0}%`,
          }}
        ></div>
      </div>
    </div>
  );
}

export default TaskCounter;
