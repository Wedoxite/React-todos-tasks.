import React, { useContext, useEffect, useState } from 'react'
import './nav.css'
import { BsBell, BsBrightnessHighFill, BsBrightnessHigh, BsSearch,BsBackpack2, BsPerson, BsCart, BsPlus, BsStarFill, BsCheck2Circle, BsDatabase, BsArrowDown,BsHouseExclamationFill,BsCalendar,BsCalendar2Date,BsCSquareFill, BsCheckSquareFill, BsStar,} from 'react-icons/bs'
import { NavLink, useNavigate } from 'react-router-dom'
import { todoContext } from '../../Context/GlobalContext'
import useDebounce from '../DebounceApi/DebounceApi'

const NavBar = () => {
  const {
        setLoginPage,
       searchQuery,
       setSearchQuery,
        handleToggleTheme,theme,isOpen, setIsOpen,
        hasImportant,importantCount,hasCompleted,
        //clearSearchInput,
        upComingCount,overDueTasks,ProfilePage,
        setProfilePage,Users
        } = useContext(todoContext)

        // console.log(searchQuery);
        // const search = useDebounce(searchQuery,300)

        // stop scrolling
        useEffect(() => {
          if (isOpen) {
            document.body.style.overflow ='hidden'
          }else{
            document.body.style.overflow ='unset'
          }
        },[isOpen])
      

 const sideBar ={
    fontWeight : 500,
    marginLeft : '1.8rem'
    
 }
 const text ={
    fontSize : '2.5rem' ,
    marginLeft : '1.8rem',
    paddingBottom: '1rem'
 }
  return (
    <div className='navbar-container flex md:justify-center lg:justify-between items-center light-dark-mode  data-theme = {theme}'>
        <NavLink to={'/'}><div className="log lg:hidden md:hidden">wedoxite</div></NavLink>
        <div className="search-input flex justify-between items-center gap-6">
          <BsSearch className='search' color='gray' size={15}/>
          <div className="input-wrapper-nav">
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
       <div className="right-nav">
          {
            theme === 'light'? <BsBrightnessHigh color='gold' size={25} onClick={handleToggleTheme}  className='cursor-pointer'/>
            : <BsBrightnessHighFill onClick={handleToggleTheme}  className='cursor-pointer theme'/>
          }
            <NavLink to={'/important'}> {importantCount > 0 ?  <div className='dot'></div> : null}<BsBell className='bell'/></NavLink>
            {
              Users ? <BsPerson className='profile' onClick={() => setProfilePage(true)}/>
             :  <span onClick={() => setLoginPage(true)} className='bg-blue-300 md:font-bold md:text-2xl hover:bg-blue-400'>Login</span>
               
            }
            <div className="burgerMenu flex items-center md:hidden ">
              <button className='outline-none p-2 rounded-md hover:bg-gray-100'
               onClick={() => setIsOpen(!isOpen)}
               >
                <svg
                  className='w-15 h-15 text-gray-700 svg'
                  fill='none'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth='2'
                  viewBox='0 0 24 24'
                  stroke='currentColor'
                  >
                    {
                      isOpen ? (<path d='M6 18L18 6M6 6l12 12'/>) : (<path d='M4 6h16M4 12h16M4 18h16'/>)
                    }
                </svg>
              </button>
            </div>
       </div>
        <div>
        {
          isOpen &&  (<div onClick={() => setIsOpen(false)} className={` fixed w-72 h-screen sm:block shadow-2xl transition-all duration-300 ease-in-out
                  shadow-gray-500 z-40 top-0 left-0 backdrop-blur-3xl bg-blue-50 ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
                <div style={sideBar} onClick={() => setIsOpen(false)}>
                   <NavLink to={'/'}><div className="log lg:hidden md:hidden text-blue-700 text-4xl dashBoard-log">wedoxite</div></NavLink>
                   <NavLink className='sideBar-options flex text-3xl gap-8 h-16 font-medium items-center dashBoard
                     hover:text-blue-300 transition-colors' to={'/'}  ><BsHouseExclamationFill/> Dashboard</NavLink>
                   <div className="upcomeing">
                     <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
                       hover:text-blue-300 transition-colors'  to={'/upcoming'}  >
                         <BsCalendar/> Upcoming {upComingCount > 0 && (
                           <span>{upComingCount ? <div className='count-1'></div> : null}</span>
                         )}</NavLink>
                   </div>
                   <div className="overdue">
                     <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
                       hover:text-blue-300 transition-colors'  to={'/overdue'}  >
                         <BsDatabase/> OverDue {overDueTasks > 0 && (<span>{overDueTasks?<div className='over-1'></div> : null}</span>)}</NavLink>
                   </div>
                   <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
                     hover:text-blue-300 transition-colors'  to={'/all'} ><BsCalendar2Date/> All Task</NavLink>
                   <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
                     hover:text-blue-300 transition-colors'  to={'/completed'}>
                      {hasCompleted ? <BsCheck2Circle/>  :  <BsCheckSquareFill color='green'/>}  Completed</NavLink>
                   <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
                     hover:text-blue-300 transition-colors'  to={'/important'}  > {hasImportant ? 
                     <BsStarFill color='gold'/>:<BsStar/>} Important <span>{importantCount > 0 && <span className='count'>{importantCount}</span>}</span></NavLink>
                  </div>
                  <h3 style={text} className='flex items-center font-bold gap-6'>Project <BsArrowDown/></h3>
                  <div style={sideBar} className="main-content2" onClick={() => setIsOpen(false)}>
                   <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
                     hover:text-blue-300 transition-colors'  to={'/work'}  onClick={() =>clearSearchInput('work')}><BsBackpack2/> Work</NavLink>
                   <NavLink className='sideBar-options flex text-3xl gap-8 h-16 font-medium items-center
                     hover:text-blue-300 transition-colors'  to={'/personal'}  ><BsPerson/> Personal</NavLink>
                   <NavLink className='sideBar-options flex text-3xl gap-8 h-16 font-medium items-center
                     hover:text-blue-300 transition-colors'  to={'/shopping'}  ><BsCart/> Shopping</NavLink>
                   <NavLink to='/add' className='sideBar-options flex text-3xl gap-8 h-16 font-medium items-center
                     hover:text-blue-300 transition-colors'  to={'/add'}  ><BsPlus/> New Project</NavLink>
                  </div>
          </div>) 
        }
       </div>
    </div>
  )
}

export default NavBar