import React from 'react'

export default function ProgressTrackers({tasks}) {
    const completedTasks=tasks.filter((t)=>t.completed).length;
    const totalTasks=tasks.length;
    const completionPercentage=totalTasks===0 ? 0 : (completedTasks/totalTasks)*100;
  return (
    <div className='progress-tracker'>
   <p>
    {completedTasks} out of {totalTasks} tasks completed
   </p>
   <div className="progress-bar">
    <div className="progress"
        style={{width:`${completionPercentage}%`}}> 
    </div>
   </div>
    </div>
  ) 
}
