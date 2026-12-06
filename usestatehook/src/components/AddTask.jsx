import { useState } from 'react';
function AddTask({onAddTask}) {
    const [task , setTask] = useState("")
     function handeladdtask() {
                onAddTask(task)
             }
    return (
        <div>
            <input type="text"
             placeholder="Add a new task"
             value={task}
             onChange={(e)=>setTask(e.target.value)}
             />

            <button onClick={handeladdtask}> Add Task</button>
        </div>
    )
}
export default AddTask;
