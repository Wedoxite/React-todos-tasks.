import React, { useContext, useState } from 'react'
import { loginWithEmailAndPassword } from '../FireBaseImplention/FireBaseConfigur/FireBaseConfig'
import { useNavigate } from 'react-router-dom'
import { todoContext } from '../../Context/GlobalContext'

const LoginIndex = () => {
  const {setLoginPage,Users} = useContext(todoContext)
  const navigate = useNavigate()
      const [loginFormData, setLoginFormData] = useState({
          email: '',
          password : ''
      }) 

      function handleLogin() {
        const {email,password} = loginFormData
        if(true){
          loginWithEmailAndPassword(email,password)
          setLoginPage(false)
          navigate('/')
          setLoginFormData({
            email: '',
            password : ''
          })
        }else{
          null
        }
       
      }
      
  return (
    <div className="login-popup-container">
        {/* <h1 className='login-popup-title'>Welcome back</h1> */}
        <div className="login-popup-input">
            <input 
            type="email" 
            name="email" 
            id="email"  
            placeholder="Enter your email" 
            required
            value={loginFormData.email}
            onChange={(event) => setLoginFormData({
              ...loginFormData,
              email : event.target.value
            })}
            />
            <input 
            type="password" 
            name="password" 
            id="password" 
            placeholder="Enter your password"
            required
             value={loginFormData.password}
            onChange={(event) => setLoginFormData({
              ...loginFormData,
              password : event.target.value
            })}
             />
            <button  className="btn" onClick={handleLogin}>Login</button>
        </div>
    </div>
  )
}

export default LoginIndex