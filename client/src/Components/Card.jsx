
import axios from 'axios';
import React, { useState, useRef, useEffect } from 'react';
import { LuPencilLine, LuMoreVertical } from "react-icons/lu";

function Card(props) {
    const status = props.status;
    const [menuVisible, setMenuVisible] = useState(false);

    // Create a ref for the menu container
    const menuRef = useRef(null);

    const remove = () => {
        props.removeTask(props.id, status);
    };

    const handleEditTask = (status) => {
        if(status == 'todo'){
            return props.editTodoTask(props.id, editTask, editTaskDescription)
        }else if(status == 'inprogress'){
            return props.editInProgressTask(props.id , editTask , editTaskDescription)
        }else if(status == 'completed'){
            return props.editCompletedTask(props.id , editTask , editTaskDescription) 
        }
    }

    const handRemoveAndMoveInProgress = () => {
        props.moveToInProgress(props.id);
    };

    const handRemoveAndMoveInCompleted = () => {
        props.moveToCompleted(props.id);
    };

    const handRemoveAndMoveTodo = () => {
        props.moveToToDo(props.id);
    };

    const completedToInProgress = () => {
        props.completedToInProgress(props.id);
    };


    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuVisible(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [menuRef]);

    // axios.get('/sign')

    const [editModalShow , setEditModalShow] = useState(false)

    const [editTask , setEditTask ] = useState(props.task)
    const [editTaskDescription , setEditTaskDescription ] = useState(props.taskDescription)

    return (
        <>

            {editModalShow && 
            <div className='fixed inset-0 text-center bg-[#222831] text-white mx-auto flex items-center justify-center z-10 p-4'>
                <div className='bg-[#222831] px-[24px] rounded-[5px] shadow-2xl shadow-slate-700'>
                    <form >
                        <label htmlFor="task" className='text-[1.5rem]'>Task:</label>
                        <br />
                        <input value={editTask} onChange={(e)=>setEditTask(e.target.value)} type="text" id="task" className='p-[10px] text-black rounded-md w-full' placeholder='enter task' />
                        <br />
                        <label htmlFor="description" className='text-[1.5rem] pt-[10px]'>Task's Description</label>
                        <br />
                        <textarea value={editTaskDescription} onChange={(e)=>setEditTaskDescription(e.target.value)} name="description" id="description" placeholder='Enter description here' className='p-[10px] text-black rounded-md w-full min-h-[120px] resize-y'></textarea>
                        <br />
                        <div className='flex justify-end'>
                            <button className='bg-white text-gray-800 text-[1.25rem] font-bold px-[20px] py-[10px] rounded-2xl hover:bg-[#027b81] my-[24px] mx-[10px]' onClick={()=>setEditModalShow(!editModalShow)} >Close</button>
                            <button type='submit' className='bg-[#00ADB5] text-[1.25rem] font-bold px-[20px] py-[10px] rounded-2xl hover:bg-[#027b81] my-[24px]' onClick={()=>handleEditTask(status)} >Edit Task</button>
                        </div>
                    </form>
                </div>
            </div>}


            <div className='relative w-[90%] text-white bg-[#00ADB5] container mx-auto rounded-[10px] m-[10px] flex items-start sm:items-center gap-3 p-2 pt-12 sm:pt-2'>
                {/* Mobile top bar */}
                <div className='absolute inset-x-0 top-0 flex items-center justify-between px-2 py-2 sm:hidden'>
                    <button onClick={()=>setEditModalShow(!editModalShow)} className='h-8 w-8 flex items-center justify-center rounded-md bg-[#027b81]/40 text-white hover:text-[#222831]'>
                        <LuPencilLine className='text-[18px] m-0 p-0' />
                    </button>
                    <div className='relative' ref={menuRef}>
                        <button
                            onClick={() => setMenuVisible(!menuVisible)}
                            className='h-8 w-8 flex items-center justify-center rounded-full bg-gray-600 hover:bg-gray-800 p-0 shadow'
                            aria-label='options'
                        >
                            <LuMoreVertical className='text-[18px] m-0 p-0' />
                        </button>
                        {menuVisible && (
                            <div className='absolute text-stone-950 right-0 mt-2 w-[170px] max-w-[80vw] bg-white rounded-lg shadow-lg z-10'>
                                {status === 'todo' && (
                                    <>
                                        <button
                                            onClick={remove}
                                            className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                        >
                                            Remove
                                        </button>
                                        <button
                                            onClick={handRemoveAndMoveInProgress}
                                            className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                        >
                                            Add to in-progress
                                        </button>
                                    </>
                                )}
                                {status === 'inprogress' && (
                                    <>
                                        <button
                                            onClick={remove}
                                            className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                        >
                                            Remove
                                        </button>
                                        <button
                                            onClick={handRemoveAndMoveTodo}
                                            className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                        >
                                            Add to ToDo
                                        </button>
                                        <button
                                            onClick={handRemoveAndMoveInCompleted}
                                            className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                        >
                                            Move to completed list
                                        </button>
                                    </>
                                )}
                                {status === 'completed' && (
                                    <>
                                        <button
                                            onClick={remove}
                                            className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                        >
                                            Remove
                                        </button>
                                        <button
                                            onClick={completedToInProgress}
                                            className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                        >
                                            Add back to in-progress
                                        </button>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Desktop edit button */}
                <button onClick={()=>setEditModalShow(!editModalShow)} className='hidden sm:flex justify-center items-center font-bold text-white hover:text-[#222831] px-[8px] text-[1.5rem] shrink-0 h-[40px] w-[40px] rounded-md bg-[#027b81]/30'><LuPencilLine /></button>
                <div className='py-[5px] flex-1 min-w-0'>
                    <p className='rounded-[10px] rounded-b-[0px] bg-[#222831] py-[8px] font-semibold px-[12px] text-[1.125rem] break-words'>
                        {props.task}
                    </p>
                    <p className='py-[10px] rounded-t-[0px] rounded-[10px] bg-[#393E46] px-[12px] text-[1rem] break-words whitespace-pre-wrap leading-relaxed max-h-[220px] overflow-y-auto'>
                        {props.taskDescription}
                    </p>
                </div>
                {/* Desktop options button */}
                <div className='relative m-[10px] items-center shrink-0 hidden sm:block' ref={menuRef}>
                    <button
                        onClick={() => setMenuVisible(!menuVisible)}
                        className='bg-gray-600 hover:bg-gray-800 p-[10px] rounded-[8px] flex items-center justify-center'
                    >
                        <LuMoreVertical className='text-[20px]' />
                    </button>
                    {menuVisible && (
                        <div className='absolute text-stone-950 right-0 mt-2 w-[200px] max-w-[70vw] bg-white rounded-lg shadow-lg z-10'>
                            {status === 'todo' && (
                                <>
                                    <button
                                        onClick={remove}
                                        className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                    >
                                        Remove
                                    </button>
                                    <button
                                        onClick={handRemoveAndMoveInProgress}
                                        className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                    >
                                        Add to in-progress
                                    </button>
                                </>
                            )}
                            {status === 'inprogress' && (
                                <>
                                    <button
                                        onClick={remove}
                                        className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                    >
                                        Remove
                                    </button>
                                    <button
                                        onClick={handRemoveAndMoveTodo}
                                        className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                    >
                                        Add to ToDo
                                    </button>
                                    <button
                                        onClick={handRemoveAndMoveInCompleted}
                                        className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                    >
                                        Move to completed list
                                    </button>
                                </>
                            )}
                            {status === 'completed' && (
                                <>
                                    <button
                                        onClick={remove}
                                        className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                    >
                                        Remove
                                    </button>
                                    <button
                                        onClick={completedToInProgress}
                                        className='w-full text-left px-[10px] py-[5px] hover:bg-gray-200'
                                    >
                                        Add back to in-progress
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Card;
