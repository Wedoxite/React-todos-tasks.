import React, { useContext } from 'react'
import './overdue.css'
import { BsCalendar2Date, BsTrashFill } from 'react-icons/bs'
import { todoContext } from '../../Context/GlobalContext'

const OverDuePage = () => {
    const {tasks,overDueTasks} = useContext(todoContext)
  return (
    <div className='over-container'>
        <div className="title flex items-center justify-center gap-7 font-bold text-5xl ">
            <h1 className='text-blue-300'>⚠️ OverDue task</h1>
        </div>
      {
        tasks.map(overDueTask => {
            const isOverDue = new Date(overDueTask.dueDate) < new Date() &&
            overDueTask.status !== 'completed';
            return(
                <div key={overDueTask?.id} className='content overdue-container flex gap-20 items-center justify-center text-3xl font-semibold'>
                    <h4>{overDueTask?.title}</h4>
                    <span>{new Date(overDueTask.dueDate).toLocaleDateString()}</span>
                    <BsTrashFill className='cursor-pointer'/>
                </div>
            )
        })
      }
    </div>
  )
}

export default OverDuePage