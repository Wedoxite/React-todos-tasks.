import React, { useContext } from 'react'
import './shopping.css'
import Auth from '../../Component/Login/Auth'
import { todoContext } from '../../Context/GlobalContext'
import { BsShopWindow, BsTrash3Fill } from 'react-icons/bs'
const Shopping = () => {
  const {tasks,handleBtnDelete} = useContext(todoContext)
  return (
   <div className='personal-container'>
        <div className="title flex items-center justify-center gap-7 font-bold text-5xl ">
           <BsShopWindow/>
          <h1>Shoppingtask</h1>
        </div>
        {
          tasks && tasks.length > 0 ? 
          tasks.map(shoppingItems => (
            <div >
              {
                shoppingItems.project === 'shopping' ? 
                <div key={shoppingItems.id} className='grid-2 flex items-center md:gap-20 p1 wrapper-container'>
                  <p>Title: {shoppingItems?.title} <span className={ `category ${shoppingItems?.category === 'high' ? 'bg-green-500': 'bg-red-500'}`}> {shoppingItems?.category}</span></p>
                  <p>Status: <span  className={`${shoppingItems?.status === 'inProgress' ? 'inProgress': 'completed'}`}>{shoppingItems?.status}</span></p>
                   <span><BsTrash3Fill size={20} onClick={() => handleBtnDelete(shoppingItems?.id)} className='bd'/></span>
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

export default Shopping