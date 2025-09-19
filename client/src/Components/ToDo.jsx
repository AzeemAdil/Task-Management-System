

import React from 'react'
import Card from './Card'

function ToDo({ editTodoTask , todolist, moveToInProgress , removeTask }) {
  return (
    <>
    
      <div className='p-[5px] mt-[24px] mx-auto rounded-3xl  bg-[#222831]   w-[80%] md:w-[30%]'>
        <h1 className=' text-[2rem] font-bold text-center text-white ' >Todo</h1>
        {todolist.map(list => (
          <Card 
            status={'todo'} 
            key={list._id} 
            id={list._id} 
            task={list.task} 
            taskDescription={list.taskDescription} 
            moveToInProgress={moveToInProgress} 
            editTodoTask ={editTodoTask}
            removeTask={removeTask} 
          />
        ))}
      </div>
    </>
  )
}

export default ToDo;
