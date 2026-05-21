import { createContext,useEffect,useMemo,useState } from "react"
import task from "../Component/Todo Data/Task"
import UseLocalStorage from '../Component/ThemeToggle/UseLocalStorage'
import Upcoming from "../Pages/Upcoming/Upcoming"
import {addDoc,collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, updateDoc, where,} from 'firebase/firestore'
import { db,auth } from "../Component/FireBaseImplention/FireBaseConfigur/FireBaseConfig"
import {useAuthState} from 'react-firebase-hooks/auth'

// const userQuery = query(collection(db,"task"),orderBy('timestamp','desc'))

export const todoContext = createContext()

function GlobalTodoContext({children}) {
    const [logoinPage, setLoginPage] = useState(false)
    const [profilePage, setProfilePage] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [addTaskInput, setAddTaskInput] = useState('')
    const [currentEditValue, setCurrentEditValue] = useState(null)
    const [addcateInput, setAddCateInput] = useState('')
    const [addProject, setAddProject] = useState('')
    const [addDateInput, setAddDateInput] = useState('')
    const [searchQuery, setSearchQuery] = useState('')
    const [currentSearch, setCurrentSearch] = useState('all')
    const [theme, setTheme] = UseLocalStorage('theme', 'light')
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)
    const [CurrentAuth, setCurrentAuth] = useState(false)
    // const [tasks, setTasks] = useState(task)
    const [tasks, setTasks] = useState([])
    const [Users] = useAuthState(auth)
    const [user, setUser] = useState(null)
    const [userInfo, setUserInfo] = useState(null)
// theme toggle
 function handleToggleTheme() {
  setTheme(theme === 'dark' ? 'light' : 'dark')
 }
 
// handle add task 
   function handlAddAndEditTask() {
    if(!addTaskInput.trim()) return setError(error)
     currentEditValue !== null ? updateDoc(doc(db,'task',currentEditValue),{
       title : addTaskInput,
       dueDate : addDateInput,
       category : addcateInput,
       project : addProject,
   })
   : addDoc(collection(db,'task'), {
       title : addTaskInput,
       dueDate : addDateInput,
       status : 'inProgress',
       isImportant : false,
       category : addcateInput,
       project : addProject,
       timestamp : serverTimestamp(),
       UsersId : Users.uid
    })
//         const newTask = {
//        id : new Date(), 
//        title : addTaskInput,
//        dueDate : addDateInput,
//        status : 'inProgress',
//        isImportant : false,
//        category : addcateInput
//     }
//    setTasks([...tasks,newTask])
     setAddTaskInput('')
     setCurrentEditValue(null)
   }
   // handle count increement
   const stats = useMemo(() =>{
    // add this guard clause
    if(!tasks)return{total:0, completed:0, inProgress: 0, overdue: 0}
     const now = new Date();
     return tasks.reduce((acc, taskItem) => {
        acc.total++
        if (taskItem.status ==='completed') {
            acc.completed++
        }
        if (taskItem.status ==='inProgress') {
            acc.inProgress++
        }
        // logic for overdue: not completed and the deadline has passed
        const isDueDate  = new Date(tasks.dueDate) < now && tasks.status !== 'completed' && tasks.status !== 'inProgress';
        if(isDueDate) acc.dueDate++
        return acc;
     },{total:0, completed:0, inProgress: 0, dueDate: 0})
   },[tasks])

// handle calculate the task percentage
     const percentage = useMemo(() =>{
    const {total,completed,inProgress,dueDate} = stats
    //prevent division by Zero if there are no task
    if(total === 0){
            return {total:0, completed:0, inProgress: 0, overdue: 0}
            }
        return {
            completed : Math.round((completed/total)*100),
        
            inProgress : Math.round((inProgress/total)*100),
        
            dueDate : Math.round((dueDate/total)*100)//.toFixed(1)
        }
   },[stats])

// handledelet task
 function handleBtnDelete(getTaskId) {
    if(window.confirm('Are you sure you want to delete this task?')){
        setTasks(tasks.filter(prev => prev.id !== getTaskId))
        deleteDoc(doc(db,'task',getTaskId))
    }
    // console.log(getTaskId);
    
 }
//handltoggle important task
// from firebase
async function handleToggleImportant(documentId,currentStatus) {
    const taskDocRef = doc(db,'task', documentId)
    // console.log(currentStatus);
    
    const newImportantStatus = !currentStatus
    // from local
    setTasks(prevTask => prevTask.map(tas =>{
    if(tas.id === documentId)
    return{...tas, isImportant: !tas.isImportant
     }
     return tas;
     }))
     
     try {
        await updateDoc(taskDocRef, {
            isImportant: newImportantStatus
        })
     } catch (error) {
        console.log(error);
        
     }
}
// from local
//  function handleToggleImportant(id) {
//     // console.log(id);
//     setTasks(prevTask => prevTask.map(tas =>{
//         if(tas.id === id)
//         return{...tas, isImportant: !tas.isImportant
//     }
//     return tas;
//     }))
//  }

 //handle toggle status
 async function handleToggleStatus(documentId,NewStatusId) {
    // console.log(NewStatusId);
    
    const taskDocRef = doc(db,'task', documentId)
    const nextStatus = NewStatusId === 'inProgress' ? 'completed' : 'inProgress'
    // update the local state
     setTasks(prevTask => {
        prevTask.map(taskStatus => {
            if(taskStatus.id === documentId){
                return{
                    ...taskStatus,
                    status : nextStatus
                }
            }
        })
     })
    
    // updating the firbase
     try {
        await updateDoc(taskDocRef, {
            status: nextStatus
        })
     } catch (error) {
        console.log(error);
        
     }
 }
//  function handleToggleStatus(statusId) {
//     // console.log(statusId);
//     setTasks(prevTask =>
//         prevTask.map(taskStatus => {
//             if (taskStatus.id === statusId) {
//                 return{
//                     ...taskStatus,
//                     status : taskStatus.status === 'inProgress' ? 'completed' : 'completed'
//                 }
//             }
//             return taskStatus;
//         })
//     )
//  }
 // handle toggleStatus using chech box
  async function handleToggleStatusCheckBox(documentId,NewStatusId) {
    // console.log(NewStatusId);
    
    const taskDocRef = doc(db,'task', documentId)
    const nextStatus = NewStatusId === 'inProgress' ? 'completed' : 'inProgress'
    // update the local state
     setTasks(prevTask => {
        prevTask.map(taskStatus => {
            if(taskStatus.id === documentId){
                return{
                    ...taskStatus,
                    status : nextStatus
                }
            }
        })
     })
    
    // updating the firbase
     try {
        await updateDoc(taskDocRef, {
            status: nextStatus
        })
     } catch (error) {
        console.log(error);
        
     }
 }
//  function handleToggleStatusCheckBox(statusID) {
//     // console.log(statusID);
//     setTasks(prevTask => 
//         prevTask.map(checkStatus => checkStatus.id === statusID ?
//              {...checkStatus, status : checkStatus.status ===  'inProgress' ? 'completed' : 'completed'}
//              : checkStatus)
//     )
//  }

 //handle singlesearch query
 
// const SearchTask = tasks.filter(searchTaskItem => searchTaskItem.title.toLowerCase().includes(
//     searchQuery.toLowerCase()
// ))
//implement multiple search
const SearchTask = useMemo(() =>{
    if(!tasks)return []
    return  tasks.filter(searchByMultiples =>{
    const search = searchQuery.toLowerCase();
    return(
        searchByMultiples?.title.toLowerCase().includes(search)||
        searchByMultiples?.status.toLowerCase().includes(search) || 
        searchByMultiples?.category.toLowerCase().includes(search)
    )
})
},[tasks,searchQuery])

//clearing search input on routing
const clearSearchInput = () => {
    if( setCurrentSearch)
    setCurrentSearch('')
    setSearchQuery('')
}
// Handle upComing page

    const now = new Date()
    const upComingTask = tasks ? tasks.filter(upComing => {
        return Upcoming.status !== 'completed' && new Date(upComing.dueDate) >= now
    }) : []

// handle over due page
  const overDueTask = useMemo(() =>{
    if(!tasks)return []
    const now = new Date();
    return tasks.filter(overDue => {
        if(overDue.status === 'completed')return false;
        const taskDate = new Date(overDue.dueDate)
        return taskDate < now
    })
  },[tasks]) 
  const overDueTasks = overDueTask.length


// fetch firebase task

// const userQuery = Users?.uid ?
//  query(collection(db,"task"),where('UsersId', '==', Users.uid),
//  orderBy('timestamp','desc')) : null
useEffect(() => {

// fetch when the users is not logged in

    // onSnapshot(userQuery,(snapShot) => {
    //     // console.log(snapShot,'snapShot');
    //      setTasks(
    //         snapShot.docs.map((docItems) => ({
    //             id : docItems.id,
    //             ...docItems.data()
    //         })),
    //         setLoading(false)
    //     )
    // })

// fetch only when the user logged in
    // if(!Users || userQuery){
    //     setTasks([])
    //     setLoading(false)
    //     return
    // }

    //  const unSubscribed = onSnapshot(userQuery,(snapShot) => {
    //     // console.log(snapShot,'snapShot');
    //      setTasks(
    //         snapShot.docs.map((docItems) => ({
    //             id : docItems.id,
    //             ...docItems.data()
    //         })),
    //         setLoading(false)
    //     )
    // })
    // return () => unSubscribed()


    if (!Users?.uid) {
        setTasks([])
        setLoading(false)
        return;
    }
    const userQuery = 
 query(collection(db,"task"),where('UsersId', '==', Users.uid),
 orderBy('timestamp','desc'));
 setLoading(true)

      const unSubscribed = onSnapshot(userQuery,(snapShot) => {
        // console.log(snapShot,'snapShot');
         setTasks(
            snapShot.docs.map((docItems) => ({
                id : docItems.id,
                ...docItems.data()
            })),
            setLoading(false)
        )
        return () => unSubscribed()
    })
    

},[ Users?.uid
    // Users,
    // userQuery
])
// console.log(tasks, 'tasks');

  
 // add as important task
  const importantTask = tasks? tasks.filter(task => task.isImportant):[];
 // check if important has task
 const hasImportant = tasks ? tasks.some(imp => imp.isImportant) : false
 const hasCompleted = tasks ? tasks.some(compl => compl.completed) : false
 // add count important
 const importantCount = tasks ? tasks.filter(task => task.isImportant).length : 0
 //add count to upcoming
    const upComingCount = tasks ? tasks.filter(upComing => {
    return Upcoming.status !== 'completed' && new Date(upComing.dueDate) >= now
    }).length : 0
    
    return <todoContext.Provider value={{
        logoinPage, 
        setLoginPage, 
        stats,
        addTaskInput, 
        setAddTaskInput,
        addcateInput,
        setAddCateInput,
        addDateInput,
        setAddProject,
        addProject,
        setAddDateInput,
       handlAddAndEditTask,
        error,
        percentage,
        tasks,
        handleBtnDelete,
        handleToggleImportant,
        importantTask,
        hasImportant,
        importantCount,
        handleToggleStatus,
        hasCompleted,
        handleToggleStatusCheckBox,
       searchQuery,
       setSearchQuery,
       SearchTask,
        clearSearchInput,
        handleToggleTheme,
        theme, 
        setTheme,
        upComingTask,
        upComingCount,
        overDueTasks,
        isOpen, setIsOpen,
        currentEditValue, 
        setCurrentEditValue,
        loading,
        profilePage, 
        setProfilePage,
        Users,
        CurrentAuth, 
        setCurrentAuth,
        userInfo, 
        setUserInfo
        }}>
        {children}
    </todoContext.Provider>
}

export default GlobalTodoContext;