import React, { useContext, useState } from 'react'
import './welcom.css'
import InputIndex from '../../Component/InputContent/InputIndex'
import { BsCheckCircle, BsFile, BsFire, BsWatch,BsPencil,BsSearch, BsStar, BsStarFill, BsTrash2  } from 'react-icons/bs'
import Important from '../Important/Important'
import { todoContext } from '../../Context/GlobalContext'
import Tasslist from '../../Component/TaskList/Tasslist'
import UseLocalStorage from '../../Component/ThemeToggle/UseLocalStorage'
import {Oval} from 'react-loader-spinner'

const WelcomIndex = () => {
    const [welcomeName, setWelcomeName] = useState('John!')
    const {
        stats,
        error,
        percentage,
        tasks,
        SearchTask,
        handleBtnDelete,
        handleToggleImportant,
        handleToggleStatus,
        currentEditValue, 
        setCurrentEditValue,
        setAddTaskInput,
        setAddCateInput,
        setAddDateInput,
        loading,
        clearSearchInput,
        searchQuery,
        setSearchQuery,
         userInfo,
        } = useContext(todoContext)
    const extractFirstName =  userInfo?.name ?  userInfo.name.trim().split(' ')[0] : 'Guest'
    const userName = extractFirstName.charAt(0).toUpperCase() + extractFirstName.slice(1).toLowerCase()
  return (
    <div className='welcome-container min-h-screen bg-gray-50'>

        <div className='content-content'>
            <h1 className='font-bold'>Welcome back, {userName}!👋</h1>
            <p>You have {stats?.inProgress} task to complete today.</p>
        </div>
        <div className="main-container">
             <div key={stats?.id} className='list-container'>
                <div className='flex gap-16 items-center card-container scale'>
                    <div>
                        <p>Total task</p>
                        <h3>{stats?.total}</h3>
                    </div>
                    <div className="icon-t">
                        <BsFile size={20} color='blue'/>
                    </div>
                </div>
                <div className='flex gap-16 items-center card-container scale'>
                    <div>
                        <p>Completed</p>
                        <h3>{stats?.completed}</h3>
                        <h4>{percentage.completed}%</h4>
                    </div>
                    <div className="icon-c">
                        <BsCheckCircle size={20} color='green'/>
                    </div>
                </div>
                <div className='flex gap-16 items-center card-container scale'>
                    <div>
                        <p>Inprogress</p>
                        <h3>{stats?.inProgress}</h3>
                        <h4>{percentage.inProgress}%</h4>
                    </div>
                     <div className="icon-i">
                        <BsWatch size={20} color='orange'/>
                    </div>
                </div>
                <div className='flex gap-16 items-center card-container scale'>
                   <div>
                        <p>Overdue</p>
                        <h3>{stats?.dueDate}</h3>
                        <h4>{percentage.dueDate}%</h4>
                   </div>
                   <div className="icon-o">
                     <BsFire size={20} color='red'/>
                   </div>
                </div>
             </div>
        </div>
        <div className="input-wrapper">
            <InputIndex/>
        </div>
        <div className="search-container-sm">
          <BsSearch className='search-sm' color='gray' size={20}/>
          <div className="input-wrapper-nav-sm">
            <input
            placeholder='Search task... ' 
            className='flex-1 shadow-2xl shadow-gray-50'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            />
            {
              searchQuery && <button onClick={() => setSearchQuery('')}>X</button>
            }
          </div>
        </div>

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
           </div>:
            <div className='min-all-container bg-gray-50'>
            {SearchTask && SearchTask.length > 0 ?
            SearchTask.map(taskLists => <div className='flex items-center md:gap-20 p1 wrapper-container'>
                <div key={taskLists?.id} className='grid-2' onClick={() =>handleToggleStatus(taskLists?.id,taskLists?.status)}>
                    <p>Title : <span >{taskLists?.title}</span> <span className={ `category ${taskLists?.category === 'high' ? 'bg-green-500': 'bg-red-500'}`}>{taskLists?.category}</span></p> 
                    <p>Status : <span className={`${taskLists?.status === 'inProgress' ? 'inProgress': 'completed'}`}>{taskLists?.status}</span></p> 
                    <p>DueDate: <span>{taskLists?.dueDate}</span></p>
                </div>
                <div className='flex md:justify-around md:gap-8 items-center icon'>
                    {
                      taskLists?.status ==="inProgress" ? <BsPencil size={20} onClick={() =>{
                        setCurrentEditValue(taskLists?.id)
                        setAddTaskInput(taskLists?.title)
                        setAddCateInput(taskLists?.category)
                        setAddDateInput(taskLists?.dueDate)
                      }}/> : null
                    }
                    <BsTrash2 size={20} className='del' onClick={() =>  handleBtnDelete(taskLists?.id)}/>
                    {
                      taskLists?.status ==="inProgress" ?
                       <button className='fav' onClick={() =>handleToggleImportant(taskLists?.id,
                        taskLists?.isImportant
                       )}>{taskLists?.isImportant ? 
                      <BsStarFill size={20} color='gold'/> : <BsStar size={20} />}</button>
                       : null
                    }
                   
                </div>
            </div>)
            : <div>
                {
                    userInfo ? <p className='text-3xl mt'>No task added! please add task</p> 
                    : <p className='text-3xl mt'>Please login to fetch users task</p>
                }
            </div>
            }
        </div>
        }
    </div>
  )
}

export default WelcomIndex