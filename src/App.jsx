import React, { useContext,useEffect } from 'react'
import SideBar from './Component/SideBar/SideBar'
import NavBar from './Component/NavBar/NavBar'
import { todoContext } from './Context/GlobalContext'
// import Login from './Component/Login/Login'
import { Route, Routes } from 'react-router-dom'
import WelcomIndex from './Pages/DashBoard/Dashboard'
import Important from './Pages/Important/Important'
import AllTask from './Pages/AllTask/AllTask'
import Upcoming from './Pages/Upcoming/Upcoming'
import Completed from './Pages/Completed/Completed'
import Shopping from './Pages/Shopping/Shopping'
import Work from './Pages/Work/Work'
import Personal from './Pages/Personal/Personal'
import ProjectIndex from './Pages/New project/Project'
import OverDuePage from './Pages/OverDue/OverDuePage'
import Auth from './Component/Login/Auth'
import FirbaseUserPage from './Component/FireBaseImplention/FireBaseUser/FirbaseUserPage'
import LoginIndex from './Component/Login/LoginIndex'

const App = () => {
  const {logoinPage,theme,profilePage,Users} = useContext(todoContext)
  
    useEffect(() => {
          if (profilePage || logoinPage) {
            document.body.style.overflow ='hidden'
          }else{
            document.body.style.overflow ='auto'
          }
        },[profilePage,logoinPage])

  return (
    <div className='min-h-screen '>
        {logoinPage? <Auth/> : null}
        {profilePage? <FirbaseUserPage/> : null}
        <SideBar/>
        <NavBar/>
       <div className="app-container" data-theme={theme}>
        
         <Routes>
          <Route path='/' element={<WelcomIndex/>}/>
          <Route path='/add' element={<ProjectIndex/>}/>
          <Route path='/important' element={<Important/>}/>
          <Route path='/overdue' element={<OverDuePage/>}/>
          <Route path='/all' element={<AllTask/>}/>
          <Route path='/upcoming' element={<Upcoming/>}/>
          <Route path='/completed' element={<Completed/>}/>
          <Route path='/work' element={<Work/>}/>
          <Route path='/personal' element={<Personal/>}/>
          <Route path='/shopping' element={<Shopping/>}/>
        </Routes>
       </div>
    </div>
  )
}

export default App