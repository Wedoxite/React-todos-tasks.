import React, { useContext } from 'react'
import './work.css'
import { todoContext } from '../../Context/GlobalContext'
import { BsFolderFill, BsTrash3Fill } from 'react-icons/bs'
const Work = () => {
  const {tasks,handleBtnDelete} = useContext(todoContext)
  return (
    <div className='work-container'>
      
          <div className='personal-container'>
            <div className="title flex items-center justify-center gap-7 font-bold text-5xl ">
              <BsFolderFill/>
              <h1>Work task</h1>
            </div>
            {
              tasks && tasks.length > 0 ? 
              tasks.map(workItems => (
                <div >
                  {
                    workItems.project === 'work' ? 
                    <div key={workItems.id} className='grid-2 flex items-center md:gap-20 p1 wrapper-container'>
                      <p>Title: {workItems?.title} <span className={ `category ${workItems?.category === 'high' ? 'bg-green-500': 'bg-red-500'}`}> {workItems?.category}</span></p>
                      <p>Status: <span  className={`${workItems?.status === 'inProgress' ? 'inProgress': 'completed'}`}>{workItems?.status}</span></p>
                       <span><BsTrash3Fill size={20} onClick={() => handleBtnDelete(workItems?.id)} className='bd'/></span>
                    </div>
                    : null
                  }
                </div>
              ))
               : <p>No personal task added yet.</p>
            }
          </div>
    </div>
  )
}

export default Work