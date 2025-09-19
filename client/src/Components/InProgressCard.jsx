import React from 'react'
import Card from './Card'

function InProgressCard({ editInProgressTask ,InProgressList , moveToToDo ,moveToCompleted ,removeTask }) {
  return (
    <>
    
      <div className='p-[5px] mt-[24px] mx-auto rounded-3xl  bg-[#222831] w-[80%] md:w-[30%]'>
        <h1 className=' text-[2rem] font-bold text-center text-white ' >In-Progress</h1>
        {InProgressList.map(list => (
          <Card 
            status={'inprogress'} 
            key={list._id} 
            id={list._id} 
            task={list.task} 
            taskDescription={list.taskDescription}  
            moveToToDo={moveToToDo}
            moveToCompleted={moveToCompleted}
            removeTask={removeTask} 
            editInProgressTask={editInProgressTask}
          />
        ))}
      </div>
    </>
  )
}

export default InProgressCard;