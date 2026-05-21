import React, { useContext } from 'react'
import './upcoming.css'
import { todoContext } from '../../Context/GlobalContext'
import {BsCalendar2Date, BsTrash3 } from 'react-icons/bs'
const Upcoming = () => {
  const {upComingTask,handleBtnDelete} = useContext(todoContext)
  return (
    <div className='upcoming-container'>
      <div className="title flex items-center justify-center gap-7 font-bold text-5xl ">
              <BsCalendar2Date color='red'/>
              <h1 className='text-blue-300'>Upcoming task</h1>
      </div>
       {
             upComingTask.length > 0 ? <div className='imp-wrapper'>
                {
                  upComingTask.map(upComingTasks=> <div className='flex items-center justify-center gap-20 text-3xl content' key={upComingTasks?.id}>
                      <h3><strong>Title:</strong> {upComingTasks?.title}</h3>
                      <p><strong>Due:</strong> {new Date(upComingTasks?.dueDate).toLocaleDateString()}</p>
                      <span><BsTrash3 onClick={() => handleBtnDelete(upComingTasks?.id)} className='bd'/></span>
                     </div>
                  )
                }
              </div> : <p className='flex items-center justify-center font-normal text-4xl'>No upComing task yet! </p>
            }
    </div>
  )
}

export default Upcoming