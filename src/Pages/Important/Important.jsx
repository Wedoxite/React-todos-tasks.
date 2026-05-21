import React, { useContext } from 'react'
import './important.css'
import { todoContext } from '../../Context/GlobalContext'
import { BsStarFill, BsTrash3 } from 'react-icons/bs'
const Important = () => {
const {importantTask,handleBtnDelete} = useContext(todoContext)
  
  return (
    <div className='important-container'>
      <div className="title flex items-center justify-center gap-7 font-bold text-5xl ">
        <BsStarFill color='gold'/>
        <h1 className='text-blue-300'>Important task</h1>
      </div>
      
      {
        importantTask.length === 0 ? <p className='flex items-center justify-center font-normal text-4xl'>No important task yet! </p> : <div className='imp-wrapper'>
          {
            importantTask.map(important => <p className='flex items-center justify-center gap-5 text-3xl' key={important?.id}>
              <p className={`content-imp flex gap-24 justify-center items-center ${important?.status ==='inProgress' ? 'inprogress' : 'completed'}`}>
                <span><strong>Title:</strong> {important?.title}</span>
                <span><strong>Status:</strong> {important?.status}</span>
                <span><BsTrash3 onClick={() => handleBtnDelete(important?.id)} className='bd'/></span>
               </p>
            </p>)
          }
        </div>
      }
    </div>
    
  )
}

export default Important