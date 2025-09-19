
import React from 'react'
import { Link } from 'react-router-dom';

function Home() {
    return (
        <>

            <div className="flex flex-col h-screen bg-[#222831] text-white items-center justify-center">
                <h1 className="text-5xl font-bold mb-4">Welcome to Your Task Manager</h1>
                <p className="text-xl mb-8 text-center">
                    Organize your tasks efficiently.
                    Manage your daily activities with ease and keep your life on track.
                </p>
                <div className="flex space-x-4">
                    <button
                        className="bg-[#00ADB5] hover:bg-[#027b81] text-white font-bold py-2 px-4 rounded-lg transition duration-300"

                    >
                        <Link to="/signUp" className='text-white underline'>
                            Sign Up
                        </Link>
                    </button>
                    <button
                        className="bg-white hover:bg-gray-200 text-[#222831] font-bold py-2 px-4 rounded-lg transition duration-300"

                    >
                        <Link to="/login" className='text-bla underline'>
                            login
                        </Link>
                    </button>
                </div>
            </div>

        </>
    )
}

export default Home