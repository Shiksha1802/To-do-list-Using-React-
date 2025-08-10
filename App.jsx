import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [task , settask] = useState("");
  const [tasks , settasks] = useState([]);
  useState(()=>{
const savedTasks = JSON.parse(localStorage.getItem("tasks"));
if(savedTasks){
  settasks(savedTasks);
}

  },[]);
  useEffect(()=>{
    localStorage.setItem("tasks" , JSON.stringify(tasks));
  },[tasks]);

 const addTask =()=>{
   if(task.trim()==="") return;
   settasks([...tasks, {text: task , completed: false}]);
    settask("");
 };
 
 const deletetask=(index) =>{
       settasks(tasks.filter((_, i)=> i !==index));
 };

 const toggleComplete= (index) =>{
  const updateTasks = tasks.map((t,i)=>
    i === index ? {...t, completed: !t.completed} : t
  );
  settasks(updateTasks);
 };

  return (

    <div className='app'>
<h1>TO-DO-List</h1>
<div className='input-section'>
  <input type="text" value={task} placeholder='Enter a task' onChange={(e)=> settask(e.target.value)} />
  <button onClick={addTask}>ADD</button>
</div>
<ul>
  {tasks.length === 0? (
    <p>No tasks yet</p>
  ): (tasks.map((t , index)=>(
    <li key={index} className={t.completed ? "completed" : ""}>
<span onClick={()=> toggleComplete(index)}>
  {t.text}
</span>
<button onClick={()=> deletetask(index)}>Delete</button>      
    </li>
  ))
  )
}
</ul>
    </div>

  );
}

export default App;
