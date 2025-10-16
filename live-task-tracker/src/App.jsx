import React, { useState,useEffect } from 'react'
import List from './components/List'
import Form from './components/form'
import ProgressTrackers from './components/progressTrackers'
import './stycle.css'
import axios from "axios";
export default function App() {
 const[tasks,setTasks]=useState([]);
useEffect(() => {
  axios.get("http://localhost:8082/api/tasks") // fetch all tasks
    .then((res) => {
      setTasks(res.data); // set the tasks in state
    })
    
}, []);

  
  const updateTask = (updatedTask, index) => {
    axios.put(`http://localhost:8082/api/tasks/${updatedTask.id}`, updatedTask)
      .then(res => {
        const newTasks = [...tasks];
        newTasks[index] = res.data;
        setTasks(newTasks);
      })
      .catch(err => console.error(err));
  };

 const deleteTask = (index) => {
    const taskId = tasks[index].id;
    axios.delete(`http://localhost:8082/api/tasks/${taskId}`)
      .then(() => setTasks(tasks.filter((_, i) => i !== index)))
      .catch(err => console.error(err));
  };

 const clearTasks = () => {
    axios.delete("http://localhost:8082/api/tasks/clear")
      .then(() => setTasks([]))
      .catch(err => console.error(err));
  };
  
  const addTask=(task)=>{
   axios.post("http://localhost:8082/api/tasks", task)
    .then((res) => {
      setTasks([...tasks, res.data]); // add the new task to state
    })
  
    // add a new task
// setTasks([...tasks,task])
  }
  return (
    <div className='App'>
      <header>
        <h1 className='title'>Live Task Tracker</h1>
        <p className='tagline'>Your friendly Task Manager</p>
      </header>
      <Form addTask={addTask}/>
      <List tasks={tasks}
      updateTask={updateTask}
      deleteTask={deleteTask}/>
      <ProgressTrackers
        tasks={tasks} />
        {tasks.length > 0 && (<button className='clear-btn'
        onClick={clearTasks}> Clear all tasks</button>)}
        
    
      
    </div>
  )

}