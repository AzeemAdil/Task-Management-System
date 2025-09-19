
import React, { useEffect, useState } from 'react'
import ToDo from './ToDo';
import InProgressCard from './InProgressCard';
import Completed from './Completed';
import api from '../api/client'

import { useCookies } from 'react-cookie'
import { useNavigate } from 'react-router-dom';

function MainContainer() {

  const [submitCount, setSubmitCount] = useState(0)
  const [deleteSwitch , setDeleteSwitch] = useState(0)
  const [changeCount , setChangeCount ] = useState(0)
  
  const [todolist, setTodoList] = useState([]);
    useEffect(() => {    
      fetchData()
      async function fetchData() {
        try {
          const response = await api.get('/api/todoTasks');
          let fetchedData = response.data;
          setTodoList(fetchedData.data);
        } catch (error) {
          console.error('Error fetching todo tasks:', error);
        }
      }
      
    }, [ submitCount , changeCount , deleteSwitch ]);
  

  const [inProgress, setInProgress] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await api.get('/api/inProgressTasks');
        let fetchedData = response.data;
        setInProgress(fetchedData.data);
      } catch (error) {
        console.error('Error fetching todo tasks:', error);
      }
    }
    fetchData();
  }, [ changeCount , deleteSwitch]);

  const [completed, setCompleted] = useState([])

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await api.get('/api/completedTasks');
        let fetchedData = response.data;
        setCompleted(fetchedData.data);
      } catch (error) {
        console.error('Error fetching todo tasks:', error);
      }
    }
    fetchData();
  }, [ changeCount , deleteSwitch]);

  const [task, setTask] = useState('')
  const [description, setDescription] = useState('')

  const [isInputModalVisible, setIsInputModalVisible] = useState(false)

  const checkInList = (task, list) => {
    return list.some(item => item.task === task)
  }

  const moveToInProgress = (id) => {

    const moveTaskid = id
      console.log(moveTaskid)
      api.put(`/api/todoToInProgress/${moveTaskid}`)
      .then(()=>{
        console.log('task move from todo to inProgress successfully')
        setChangeCount((prevCount) => prevCount + 1)
      })
      .catch((error)=>{
        console.log(error)
      })

  }

  const moveToToDo = (id) => {

    const moveTaskid = id
      console.log(moveTaskid)
      api.put(`/api/inProgressToTodo/${moveTaskid}`)
      
      .then(()=>{
        console.log('task move from inProgress to todo successfully')
        setChangeCount((prevCount) => prevCount + 1)
      })
      .catch((error)=>{
        console.log(error)
      })

  }

  const moveToCompleted = (id) => {

    const moveTaskid = id
      console.log(moveTaskid)
      api.put(`/api/inProgressToCompleted/${moveTaskid}`)
      
      .then(()=>{
        console.log('task move from inProgress to todo successfully')
        setChangeCount((prevCount) => prevCount + 1)
      })
      .catch((error)=>{
        console.log(error)
      })
  }

  const completedToInProgress = (id) => {

    const moveTaskid = id
      console.log(moveTaskid)
      api.put(`/api/completedToInProgress/${moveTaskid}`)
      
      .then(()=>{
        console.log('task move from inProgress to todo successfully')
        setChangeCount((prevCount) => prevCount + 1)
      })
      .catch((error)=>{
        console.log(error)
      })
  }

  const removeTask = (taskId, listType) => {
    if (listType === 'todo') {
      const deleteTaskid = taskId
      console.log(deleteTaskid)
      api.delete(`/api/todoTasks/${deleteTaskid}`)
      
      .then(()=>{
        console.log('todo task deleted')
        setDeleteSwitch((prevCount) => prevCount + 1)
      })
      .catch((error)=>{
        console.log(error)
      })
      
    } else if (listType === 'inprogress') {
      const deleteTaskid = taskId
      console.log(deleteTaskid)
      api.delete(`/api/inProgressTasks/${deleteTaskid}`)
      
      .then(()=>{
        console.log('inprogress task deleted')
        setDeleteSwitch((prevCount) => prevCount + 1)
      })
      .catch((error)=>{
        console.log(error)
      })
    } else if (listType === 'completed') {
      const deleteTaskid = taskId
      console.log(deleteTaskid)
      api.delete(`/api/completedTasks/${deleteTaskid}`)
      
      .then(()=>{
        console.log('completed task deleted')
        setDeleteSwitch((prevCount) => prevCount + 1)
      })
      .catch((error)=>{
        console.log(error)
      })
    }
    
  };

  const [cookies] = useCookies(['token']); 

   

  const token = cookies.token; // JWT, may be undefined
  let decodedPayload = {};
  try {
    if (token) {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      decodedPayload = JSON.parse(atob(base64));
    }
  } catch (e) {
    console.error('Invalid token, cannot decode');
  }


  const handleSubmit = (e) => {
    closeModal()
    e.preventDefault();
    
    let payload = {
      task: task.trim(),
      taskDescription: description.trim(),
      email: decodedPayload.email
    };

    if (task.length <= 0 || description.length <= 0) {
      alert(`Enter task and task's description`)
    } else if (checkInList(payload.task, todolist)) {
      const question = confirm('Task Already in ToDo list! you sure you want to add it ?')
      if (question) {
        async function fetchData() {
          try {
            await api.post('/api/', payload);
            console.log("todo task posted")
            setSubmitCount((prevCount) => prevCount + 1);

          } catch (error) {
            console.error('Error posting todo tasks:', error);
          }
        }
        fetchData();

      }
    } else if (payload.task.length > 0 || payload.taskDescription.length > 0) {
      async function fetchData() {
        try {
          await api.post('/api/', payload);
          console.log("todo task posted")
          setSubmitCount((prevCount) => prevCount + 1)
        } catch (error) {
          console.error('Error posting todo tasks:', error);
        }
      }
      fetchData();

      setTask('')
      setDescription('')
      
    }
  }

  const editTodoTask = (taskId , task , taskDescription ) => {

    const editedTodoTask = {
      task: task,
      taskDescription : taskDescription
    }

      api.patch(`/api/editTodoTask/${taskId}` , editedTodoTask)
      .then(()=>{
        console.log("task posted for edit")
      })
      .catch((error)=>{
        console.error(`ERROR posting for edit: ${error}` )
      })
  }

  const editInProgressTask = (taskId , task , taskDescription ) => {

    const editedInProgressTask = {
      task: task,
      taskDescription : taskDescription
    }

      api.patch(`/api/editInProgressTask/${taskId}` , editedInProgressTask)
      .then(()=>{
        console.log("task posted for edit")
      })
      .catch((error)=>{
        console.error(`ERROR posting for edit: ${error}` )
      })
  }

  const editCompletedTask = (taskId , task , taskDescription ) => {

    const editedCompletedTask = {
      task: task,
      taskDescription : taskDescription
    }

      api.patch(`/api/editCompletedTask/${taskId}` , editedCompletedTask)
      .then(()=>{
        console.log("task posted for edit")
      })
      .catch((error)=>{
        console.error(`ERROR posting for edit: ${error}` )
      })
  }

  const openModal = () => {
    setIsInputModalVisible(true)
  }

  const closeModal = () => {
    setIsInputModalVisible(false)
  }

  const navigate = useNavigate()

  const logoutHandle =(name) => {
    document.cookie = name + '=; Max-Age=0; path=/;';
    navigate('/')
  }

  
  

  return (
    <>
      <div className='text-center bg-[#222831] text-white mx-auto px-2 sm:px-4'>
        <nav>
          <ul className=' flex justify-between items-center gap-2 sm:gap-0' >
            <li className=' text-[2rem]  font-bold ' >Task Management App</li>
            <li><button onClick={openModal} type='button' className='bg-[#00ADB5] text-[1rem] px-[12px] py-[8px] sm:text-[1.25rem] sm:px-[20px] sm:py-[10px] font-bold rounded-2xl hover:bg-[#027b81] my-[16px] sm:my-[24px] relative '>Add Task</button></li>

            <li>
            
            <button onClick={()=>logoutHandle('token')} type='button' className='bg-[#00ADB5] text-[1rem] px-[12px] py-[8px] sm:text-[1.25rem] sm:px-[20px] sm:py-[10px] font-bold rounded-2xl hover:bg-[#027b81] my-[16px] sm:my-[24px] relative '>Logout</button>
            </li>
          </ul>
        </nav>
        {isInputModalVisible &&
          <div className='fixed inset-0 flex scale-[1.5] items-center justify-center z-10'>
            <div className='bg-[#222831] px-[16px] sm:px-[24px] rounded-[5px] shadow-2xl shadow-slate-700'>
              <form onSubmit={handleSubmit}>
                <label htmlFor="task" className='text-[1.5rem]'>Task:</label>
                <br />
                <input type="text" id="task" className='p-[10px] text-black rounded-md' value={task} onChange={(e) => setTask(e.target.value)} placeholder='type here' />
                <br />
                <label htmlFor="description" className='text-[1.5rem] pt-[10px]'>Task's Description</label>
                <br />
                <textarea name="description" id="description" placeholder='Enter description here' value={description} onChange={(e) => setDescription(e.target.value)} className='p-[10px] text-black rounded-md scale-[1.1]'></textarea>
                <br />
                <div className='flex justify-end'>
                  <button className='bg-white text-gray-800 text-[1.25rem] font-bold px-[20px] py-[10px] rounded-2xl hover:bg-[#027b81] my-[24px] mx-[10px]' onClick={closeModal}>Close</button>
                  <button type='submit' className='bg-[#00ADB5] text-[1.25rem] font-bold px-[20px] py-[10px] rounded-2xl hover:bg-[#027b81] my-[24px]' >Add Task</button>
                </div>
              </form>
            </div>
          </div>
        }


      </div>
      <div className='md:flex md:justify-around bg-[#222831] py-[6px] sm:py-[10px]' >
        
        <ToDo  todolist={todolist} editTodoTask={editTodoTask} moveToInProgress={moveToInProgress} removeTask={removeTask} />
        <InProgressCard InProgressList={inProgress} editInProgressTask={editInProgressTask} moveToToDo={moveToToDo} moveToCompleted={moveToCompleted} removeTask={removeTask} />
        <Completed editCompletedTask={editCompletedTask} completedList={completed} completedToInProgress={completedToInProgress} removeTask={removeTask} />
      </div>
    </>
  )
}

export default MainContainer;
