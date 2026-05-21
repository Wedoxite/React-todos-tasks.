import React, { useContext } from 'react'
import './completed.css'
import { todoContext } from '../../Context/GlobalContext'
import { BsTrash2 } from 'react-icons/bs'

const Completed = () => {
  const {tasks,handleBtnDelete} = useContext(todoContext)
  // console.log(tasks);
  
  return (
    <div className='completed-container'>
      <h1>Completed task</h1>
      {tasks && tasks.length > 0 ?
        tasks.map(taskLis =>
        <div>
          {taskLis.status === 'completed' ?
          <div className='completed-wrapper' key={taskLis?.id}>
            <p ><span className='font-bold'>Title :</span> {taskLis?.title}</p>
            <p ><span className='font-bold'>Status :</span> {taskLis?.status}</p>
            <BsTrash2 className='del' onClick={()=>handleBtnDelete(taskLis?.id)} size={20}/>
          </div>
          : null}
        </div>)
        : <p className='empty-task'>No task added! please add task</p>
      }
    </div>
  )
}

export default Completed