import TaskList from './components/TaskList'
import TaskItem from './components/TaskItem'

import './App.css'

function App  () {

  const tarea = {
    id: 1,
    completed: true,
    title: "Tarea 1"
  }
return(
  <>
    <TaskList/>
    <TaskItem task={tarea}/>
  </>
)
}

export default App