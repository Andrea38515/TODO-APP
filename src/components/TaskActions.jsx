import React from "react";
import "./TaskActions.css";

const STORAGE_KEY = "tasks";

const TaskActions = ({ task, tasks, setTasks, onEdit }) => {
  const saveTasks = (updatedTasks) => {
    setTasks(updatedTasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
  };

  const handleToggleComplete = () => {
    const updatedTasks = tasks.map((item) =>
      item.id === task.id
        ? { ...item, completed: !item.completed }
        : item
    );

    saveTasks(updatedTasks);
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Quieres eliminar la tarea "${task.title}"?`
    );

    if (!confirmed) return;

    const updatedTasks = tasks.filter((item) => item.id !== task.id);

    saveTasks(updatedTasks);
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(task);
    }
  };

  return (
    <div className="task-actions">
      <button
        type="button"
        className={`task-actions__button ${
          task.completed
            ? "task-actions__button--undo"
            : "task-actions__button--complete"
        }`}
        onClick={handleToggleComplete}
        aria-label={
          task.completed
            ? `Marcar ${task.title} como pendiente`
            : `Completar ${task.title}`
        }
      >
        {task.completed ? "↩ Pendiente" : "✓ Completar"}
      </button>

      <button
        type="button"
        className="task-actions__button task-actions__button--edit"
        onClick={handleEdit}
        aria-label={`Editar ${task.title}`}
      >
        ✎ Editar
      </button>

      <button
        type="button"
        className="task-actions__button task-actions__button--delete"
        onClick={handleDelete}
        aria-label={`Eliminar ${task.title}`}
      >
        🗑 Eliminar
      </button>
    </div>
  );
};

export default TaskActions;