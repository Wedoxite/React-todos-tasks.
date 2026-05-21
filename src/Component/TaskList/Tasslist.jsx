import React, { useContext } from 'react'
import { BsStar, BsStarFill, BsTrash2 } from 'react-icons/bs'
import { todoContext } from '../../Context/GlobalContext'
import task from '../../Component/Todo Data/Task'
const Tasslist = ({taskLists}) => {
  const {tasks, handleBtnDelete,handleToggleImportant,handleToggleStatusCheckBox} = useContext(todoContext)
    // console.log(taskLists);
    
  return (

    <div className=' wrapper p1' >
        <input type="checkbox" checked={taskLists?.status === 'completed'}
        onChange={()=>handleToggleStatusCheckBox(taskLists?.id, taskLists?.status)} />
      <div className=" grid-2" key={taskLists?.id}>
        <p>Title : <span >{taskLists?.title}</span></p> 
        <p>Status : <span className={`${taskLists?.status === 'inProgress' ? 'inProgress': 'completed'}`}>{taskLists?.status}</span></p> 
        <p>DueDate: <span>{taskLists?.dueDate}</span></p>
      </div>
      <div className='flex items-center gap-5 pl-8'>
        <BsTrash2  className='del' onClick={() =>  handleBtnDelete(taskLists?.id)}/>
          {
           taskLists?.status === 'inProgress' ?  <button className='fav' onClick={() =>handleToggleImportant(taskLists?.id,taskLists?.isImportant)}>{taskLists?.isImportant? 
        <BsStarFill  color='gold'/> : <BsStar  />}</button> : null
          }
      </div>
        
    </div>
    

  )
}

export default Tasslist