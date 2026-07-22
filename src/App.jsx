import TaskList from "./components/TaskList";

const tasks = [
  {
    id: 1,
    title: "Estudiar React",
    description: "Repasar componentes y props",
    completed: false,
  },
  {
    id: 2,
    title: "Hacer ejercicio",
    description: "30 minutos de caminata",
    completed: true,
  },
];

function App() {
  const handleToggleComplete = (id) => {
    console.log("Completar tarea:", id);
  };

  const handleDelete = (id) => {
    console.log("Eliminar tarea:", id);
  };

  return (
    <TaskList
      tasks={tasks}
      onToggleComplete={handleToggleComplete}
      onDelete={handleDelete}
    />
  );
}

export default App;