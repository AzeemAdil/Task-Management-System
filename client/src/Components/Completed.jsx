import React from 'react'
import Card from './Card'

function Completed({ editCompletedTask ,completedList , completedToInProgress , removeTask}) {
  return (
    <>
    
      <div className='p-[5px] mt-[24px] mx-auto rounded-3xl  bg-[#222831] w-[80%] md:w-[30%]'>
        <h1 className=' text-[2rem] font-bold text-center text-white ' >Completed</h1>
        {completedList.map(list => (
          <Card 
            status={'completed'} 
            key={list._id} 
            id={list._id} 
            task={list.task} 
            taskDescription={list.taskDescription}  
            completedToInProgress={completedToInProgress}
            removeTask={removeTask} 
            editCompletedTask={editCompletedTask}
          />
        ))}
      </div>
    </>
  )
}

export default Completed;