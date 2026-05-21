import React, { useContext, useState } from 'react'
import './welcom.css'
import task from '../Component/Todo Data/Task'
import { BsCheckCircle, BsFile, BsFire, BsWatch } from 'react-icons/bs'
import InputIndex from '../Component/InputContent/InputIndex'
import { todoContext } from '../Context/GlobalContext'

const WelcomIndex = () => {
    const [welcomeName, setWelcomeName] = useState('John!')
    const [numberOfTask, setNumberOfTask] = useState(3)
  return (
    <div className='welcome-container min-h-64 bg-gray-50'>

        <div className='content-content'>
            <h1 className='font-bold'>Welcome back, {welcomeName}👋</h1>
            <p>You have {numberOfTask} task to complete today.</p>
        </div>
        <div className="main-container">
            {task && task.length > 0 ?
             task.map(taskItem => <div key={taskItem.id} className=' flex gap-20 items-center list-container'>
                <div className='flex gap-16 items-center card-container scale'>
                    <div>
                        <p>Total task</p>
                        <h3>{taskItem?.totalTask}</h3>
                    </div>
                    <div className="icon-t">
                        <BsFile size={20} color='blue'/>
                    </div>
                </div>
                <div className='flex gap-16 items-center card-container scale'>
                    <div>
                        <p>Completed</p>
                        <h3>{taskItem?.completed}</h3>
                        <h4>20%</h4>
                    </div>
                    <div className="icon-c">
                        <BsCheckCircle size={20} color='green'/>
                    </div>
                </div>
                <div className='flex gap-16 items-center card-container scale'>
                    <div>
                        <p>In progress</p>
                        <h3>{taskItem?.inprogress}</h3>
                        <h4>30%</h4>
                    </div>
                     <div className="icon-i">
                        <BsWatch size={20} color='orange'/>
                    </div>
                </div>
                <div className='flex gap-16 items-center card-container scale'>
                   <div>
                        <p>Over due</p>
                        <h3>{taskItem?.overdue}</h3>
                        <h4>50%</h4>
                   </div>
                   <div className="icon-o">
                     <BsFire size={20} color='red'/>
                   </div>
                </div>
             </div>)
             : null}
        </div>
        <InputIndex/>
    </div>
  )
}

export default WelcomIndex