import AddTask from './components/AddTask';
import Tasks from './components/Tasks';
import TasksList from './components/TasksList';
import { useState } from 'react';
function App() {
  const [tasks, setTasks] = useState(["Task 1", "Task 2", "Task 3"]);
  function handelTaskAdd(newtask){
setTasks([...tasks, newtask])
  }
return (
  <div>
   <Tasks count={tasks.length} />
   <TasksList tasks={tasks} />
   <AddTask onAddTask={handelTaskAdd} />
  </div>
)
}
export default App;
