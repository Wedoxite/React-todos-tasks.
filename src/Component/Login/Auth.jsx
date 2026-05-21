import React, { useState, useEffect,useContext} from 'react'
import './auh.css'
import LoginIndex from './LoginIndex'
import RegisterIndex from './RegisterIndex'
import { todoContext } from "../../Context/GlobalContext"

const Auth = () => {
    
    const {loginPage,setLoginPage,CurrentAuth, setCurrentAuth} = useContext(todoContext)

            useEffect(() => {
          if (loginPage) {
            document.body.style.overflow ='hidden'
          }else{
            document.body.style.overflow ='auto'
          }
        },[loginPage])
  return (
    <div className='login-container'>
        <div className="login-popup-container">
            <div className="login-popup-title">
                <h1>{CurrentAuth ?  'Create account' :  'Welcome back'}</h1>
                <button className="login-popup-title" onClick={() => setLoginPage(false)}>X</button>
            </div>
            {
                CurrentAuth ?  <RegisterIndex/>  : <LoginIndex/>
            }
            <div className="dyna">
                {
                    CurrentAuth === false ?  <p> Dont have an account? <span onClick={() => setCurrentAuth(true)}>Click here</span></p> :
                    <p>Already have an account? <span onClick={() => setCurrentAuth(false)}>Login here</span></p>
                }  
            </div>
        </div>
    </div>
  )
}

export default Auth