import React, { useContext } from 'react'
import './input.css'
import { BsFlag } from 'react-icons/bs'
import { todoContext } from '../../Context/GlobalContext'
const InputIndex = () => {
  const { addTaskInput,
          setAddTaskInput,
          handlAddTask,
          addDateInput, 
          setAddDateInput,
          addcateInput, 
          setAddCateInput,
          setAddProject,
          addProject,
          handlAddAndEditTask,
          Users,
          setLoginPage,
          currentEditValue} = useContext(todoContext)
          // console.log(addcateInput);
          function handleEditAndAdd() {
            if(!Users){
              console.log('current user info state', Users);
              
              setLoginPage(true)
            }else{
             handlAddAndEditTask()
            }
          }
  return (
    <div className='input-container'>
      <div className="input-controls ">

        <div className="add-input-1 bg-white flex justify-between items-center">
          <BsFlag color='blue' className='flag'/>
          <input 
           type="text" 
           placeholder='Add a new task...' 
           className='add-input-input' 
           value={addTaskInput} 
           onChange={(event) => setAddTaskInput(event.target.value)}/>
          <button className='bg-blue-300 hover:bg-blue-400' onClick={handleEditAndAdd}>{
            currentEditValue !== null ? 'Edit task': 'Add task'
            }</button>
        </div>

        <div className="drop-down">
          <input type="date" name="date" id="date"  value={addDateInput} onChange={(event) => setAddDateInput(event.target.value)}/>
          <select value={addcateInput} onChange={(event) => setAddCateInput(event.target.value)}>
            <option>Select category</option>
            <option value="high" className=' text-green-500'>High</option>
            <option value="low" className='text-red-500'>Low</option>
          </select>
          <select value={addProject} onChange={(event) => setAddProject(event.target.value)}>
            <option>Select your project</option>
            <option value="All" className=' text-green-500'>ALL</option>
            <option value="work" className=' text-green-500'>Work</option>
            <option value="personal" className='text-red-500'>Personal</option>
            <option value="shopping" className='text-red-500'>Shopping</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default InputIndex