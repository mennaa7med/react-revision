import { useState } from "react";
function Tasks (){
const[tasks , setTasks] =useState([
    "study react",
   " study js",
   "go to gym"

])

const [newTask, setNewtask ]= useState("")
const [editindex , setEditIndex]= useState(null)
const[ count , setCount] = useState(0)

function tasksadd(){
if(newTask.trim() ==="") return
  setTasks([...tasks, newTask]);
setNewtask("")

}
function saveTask(){
    if (newTask.trim() === "") return;

    setTasks(tasks.map((task, i) =>
        i === editindex ? newTask.trim() : task
    ));
     setNewtask("");
    setEditIndex(null);
}
function deletetask(index){//1 2 3 []=>1
    setTasks(tasks.filter((task , i)=>i !==index))
}
function edittask(index){
setEditIndex(index)
setNewtask(tasks[index])
}

function increese(){

setCount(precount => precount+1)
setCount(precount => precount+1)
setCount(precount => precount+1)

}
return(
    <div>
      <input
      required
      type="text"
      value={newTask}
      onChange={(e)=>setNewtask(e.target.value)}>
      </input>
    <ul>
     {tasks.map((task , index)=>
    <li key={index} >{task}
        <button onClick={()=>deletetask(index)}>delete</button>
        <button onClick={()=>edittask(index)}>edit</button>
    </li>
    )}
    </ul>
    {editindex === null?(
            <button onClick={tasksadd}>ADD</button>
    )
    : (            <button onClick={saveTask}>save</button>
)
 }
 <button onClick={increese}> increase</button>
 <p>{count}</p>
    </div>
)
}
export default Tasks;
