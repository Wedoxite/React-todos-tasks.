import React, { useContext } from 'react'
import {NavLink} from 'react-router-dom'
import { BsArrowDown,BsHouseExclamationFill,BsCalendar,BsCalendar2Date,BsCSquareFill, BsCheckSquareFill, BsStar, BsBackpack2, BsPerson, BsCart, BsPlus, BsStarFill, BsCheck2Circle, BsDatabase} from 'react-icons/bs'
import './sider.css'
import { todoContext } from '../../Context/GlobalContext'
const SideBar = () => {
  const {hasImportant,importantCount,hasCompleted,clearSearchInput,upComingCount,overDueTasks} = useContext(todoContext)
 const logo ={
    color : 'blue',
    paddingTop : '2rem',
    paddingBottom : '2rem',
    fontSize : 'bold'
 }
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
    <div className=' w-72 sidebar-container' >
      <div style={logo} className="logo">
            <h1 className=' text-blue-800 text-shadow-black text-center text-4xl font-black'>WEDOXITE</h1>
      </div>
      <div style={sideBar}>
        <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
          hover:text-blue-300 transition-colors' to={'/'}  onClick={() =>clearSearchInput()}><BsHouseExclamationFill/> Dashboard</NavLink>
        <div className="upcomeing">
          <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
            hover:text-blue-300 transition-colors'  to={'/upcoming'}  onClick={() =>clearSearchInput()}>
              <BsCalendar/> Upcoming {upComingCount > 0 && (
                <span>{upComingCount ? <div className='count-1'></div> : null}</span>
              )}</NavLink>
        </div>
        <div className="overdue">
          <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
            hover:text-blue-300 transition-colors'  to={'/overdue'}  onClick={() =>clearSearchInput()}>
              <BsDatabase/> OverDue {overDueTasks > 0 && (<span>{overDueTasks?<div className='over-1'></div> : null}</span>)}</NavLink>
        </div>
        <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
          hover:text-blue-300 transition-colors'  to={'/all'} onClick={() =>clearSearchInput()}><BsCalendar2Date/> All Task</NavLink>
        <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
          hover:text-blue-300 transition-colors'  to={'/completed'}>
           {hasCompleted ? <BsCheck2Circle/>  :  <BsCheckSquareFill color='green'/>}  Completed</NavLink>
        <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
          hover:text-blue-300 transition-colors'  to={'/important'}  onClick={() =>clearSearchInput()}> {hasImportant ? 
          <BsStarFill color='gold'/>:<BsStar/>} Important <span>{importantCount > 0 && <span className='count'>{importantCount}</span>}</span></NavLink>
       </div>
       <h3 style={text} className='flex items-center font-bold gap-6'>Project <BsArrowDown/></h3>
       <div style={sideBar} className="main-content2">
        <NavLink className='sideBar-options flex text-3xl gap-8  h-16 font-medium items-center
          hover:text-blue-300 transition-colors'  to={'/work'}  onClick={() =>clearSearchInput()}><BsBackpack2/> Work</NavLink>
        <NavLink className='sideBar-options flex text-3xl gap-8 h-16 font-medium items-center
          hover:text-blue-300 transition-colors'  to={'/personal'}  onClick={() =>clearSearchInput()}><BsPerson/> Personal</NavLink>
        <NavLink className='sideBar-options flex text-3xl gap-8 h-16 font-medium items-center
          hover:text-blue-300 transition-colors'  to={'/shopping'}  onClick={() =>clearSearchInput()}><BsCart/> Shopping</NavLink>
        <NavLink to='/add' className='sideBar-options flex text-3xl gap-8 h-16 font-medium items-center
          hover:text-blue-300 transition-colors'  to={'/add'}  onClick={() =>clearSearchInput()}><BsPlus/> New Project</NavLink>
       </div>
       
    </div>
  )
}

export default SideBar