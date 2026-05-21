import React, { useContext } from 'react'
import './personal.css'
import { todoContext } from '../../Context/GlobalContext'
import { BsPersonBoundingBox, BsTrash3Fill } from 'react-icons/bs'
const personal = () => {
 const {tasks,handleBtnDelete} = useContext(todoContext)
 console.log(tasks);
 
  return (
    <div className='personal-container'>
      <div className="title flex items-center justify-center gap-7 font-bold text-5xl ">
         <BsPersonBoundingBox/>
        <h1>Personal task</h1>
      </div>
      {
        tasks && tasks.length > 0 ? 
        tasks.map(personalItems => (
          <div >
            {
              personalItems.project === 'personal' ? 
              <div key={personalItems.id} className='grid-2 flex items-center md:gap-20 p1 wrapper-container'>
                <p>Title: {personalItems?.title} <span className={ `category ${personalItems?.category === 'high' ? 'bg-green-500': 'bg-red-500'}`}> {personalItems?.category}</span></p>
                <p>Status: <span  className={`${personalItems?.status === 'inProgress' ? 'inProgress': 'completed'}`}>{personalItems?.status}</span></p>
                 <span><BsTrash3Fill size={20} onClick={() => handleBtnDelete(personalItems?.id)} className='bd'/></span>
              </div>
              : null
            }
          </div>
        ))
         : <p>No personal task added yet.</p>
      }
    </div>
  )
}

export default personal