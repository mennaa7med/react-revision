function TasksList(){
    const tasks = [
  "Doing my homework",
  "Reading a book",
  "Studying",
  "Cleaning my room"
];
return (
    <ul>
      {tasks.map((task, index) => (
  <li key={index}>
    {index} - {task}
  </li>
      ))}

    </ul>
)
}
export default TasksList;
