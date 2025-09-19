import React, { useEffect, useState } from 'react'
import axios from 'axios'

function SearchBar() {

    const [search , setSearch] = useState(0);
    const [todo , setTodo ] = useState([]) 

    useEffect(() => {

        fetchData()

        async function fetchData() {
            try {
              const response = await axios.get('http://localhost:5050/api/todoTasks', { withCredentials: true });
              let fetchedData = response.data;
              setTodo(fetchedData.data);
            } catch (error) {
              console.error('Error fetching todo tasks:', error);
            }
          }
    } , [search])

    return (
        <>
            <div>
                <label htmlFor="search"> search for task </label>
                <input onClick={(prevCount)=>setSearch(prevCount + 1)} type="text" id='search' />
            </div>
        </>
    )
}

export default SearchBar