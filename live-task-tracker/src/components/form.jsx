import React from 'react'
import { useState } from 'react'
export default function Form({addTask}) {
    const [task, setTask] = useState("")
    const[priority,setPriority]=useState("High")
    const[category,setCategory]=useState("General")

    const handleSubmit=(e)=>{
        e.preventDefault();
         if (!task.trim()) return;
        addTask({text:task,priority,category,completed:false})

        //reset state:
        setTask("");
        setPriority("High");
        setCategory("General");
    }
      
  return (
   <form  onSubmit={handleSubmit}
     className='task-form'>
     <div id="inp">
        <input
        type="text"
        placeholder='Enter your task'
        value={task}
        onChange={(e)=>setTask(e.target.value) }/>
        <span><button type='submit' disabled={!task.trim()}>Add Task</button></span>
      
    </div>
    <div id="btns">
        <select  value ={priority}onChange={(e)=>setPriority(e.target.value)}>
        <option value="High">High</option>
           <option value="Medium">Medium</option>
        <option value="Low">Low</option>
        </select>
         <select value={category} onChange={(e)=>setCategory(e.target.value)}>
        <option value="General">General</option>
        <option value="work">work Related</option>
        <option value="personal">Personal</option>
        </select>
    </div>
   </form>
  )
}

