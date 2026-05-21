import React, { useContext } from 'react'
import './all.css'
import Tasslist from '../../Component/TaskList/Tasslist'
import { todoContext } from '../../Context/GlobalContext'
import {Oval} from 'react-loader-spinner'

const AllTask = () => {
   const {tasks,SearchTask,loading} = useContext(todoContext)
  return (
    <div className='all-container min-h-screen bg-gray-50'>
      <h1 className='text-center font-extrabold text-6xl text-gray-700'>All Task</h1>
        {
          loading ?
           <div className=' loading flex justify-center items-center'>
             <Oval
            height={50}
            width={50}
            color="skyblue"
            visible={true}
            ariaLabel="oval-loading"
            secondaryColor="#ffff"
            strokeWidth={5}
            strokeWidthSecondary={2}
            /> 
           </div>
           
          : <div>
            {SearchTask && SearchTask.length > 0 ?
            SearchTask.map(taskLists => <div className='flex items-center justify-center list'>
          <Tasslist taskLists={taskLists}/>
        </div>)
        : <p className='empty-task'>No task added! please add task</p>
        }
          </div>
        }
    </div>
  )
}

export default AllTask