import './project.css'

import React, { useContext } from 'react'
import './project.css'
import { BsFlag } from 'react-icons/bs'
import { todoContext } from '../../Context/GlobalContext'
const ProjectIndex = () => {
    const { 
          addTaskInput, 
          setAddTaskInput,
          handlAddTask,
          addDateInput, 
          setAddDateInput,
          addcateInput, 
          setAddCateInput} = useContext(todoContext)
  return ( 
    <div className='project-container'>
      <div className="input-controls ">

        <div className="add-input bg-white flex justify-between items-center">
          <BsFlag color='blue'/>
          <input 
           type="text" 
           placeholder='Add a new task...' 
           className='max-w-80 flex-1' 
           value={addTaskInput} 
           onChange={(event) => setAddTaskInput(event.target.value)}
          />
          <button className='bg-blue-300 hover:bg-blue-400' onClick={handlAddTask}>Add task</button>
        </div>

        <div className="drop-down">
          <input type="date" name="date" id="date"  value={addDateInput} onChange={(event) => setAddDateInput(event.target.value)}/>
          <select value={addcateInput} onChange={(event) => setAddCateInput(event.target.value)}>
            <option>Select category</option>
            <option value="high" className=' text-green-500'>High</option>
            <option value="low" className='text-red-500'>Low</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default ProjectIndex 