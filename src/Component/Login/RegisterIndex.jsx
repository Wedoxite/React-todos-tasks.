import React, { useContext, useState } from 'react'
import './auh.css'
import { registerWithEmailAndPassword } from '../FireBaseImplention/FireBaseConfigur/FireBaseConfig'
import { useNavigate } from 'react-router-dom'
import { todoContext } from '../../Context/GlobalContext'
const RegisterIndex = () => {
  const{setCurrentAuth} = useContext(todoContext)
  const navigate = useNavigate()
          const [registerFormData, setRegisterFormData] = useState({
          name : '',
          email: '',
          password : ''
      })
      function handleRegister() {
        const {name,email,password} = registerFormData
        registerWithEmailAndPassword(name,email,password)
        setRegisterFormData({
          name : '',
          email: '',
          password : ''
        })
      }
  return (
    <div className="login-popup-container">
        {/* <h1 className='login-popup-title'>Create account</h1> */}
        <div className="login-popup-input">
                <input 
                type="text" 
                name="name" 
                id="name" 
                placeholder="Enter your name" required
                value={registerFormData.name}
                onChange={(event) => setRegisterFormData({
                  ...registerFormData,
                  name : event.target.value
                })}
                />
                <input 
                type="email" 
                name="email" 
                id="email"  
                placeholder="Enter your email" 
                required
                 value={registerFormData.email}
                onChange={(event) => setRegisterFormData({
                  ...registerFormData,
                  email : event.target.value
                })}
                />
                <input 
                type="password" 
                name="password" 
                id="password" 
                placeholder="Enter your password" 
                required
                 value={registerFormData.password}
                onChange={(event) => setRegisterFormData({
                  ...registerFormData,
                  password : event.target.value
                })} 
                />
                <button  className="btn" onClick={handleRegister}>Register</button>
        </div>
    </div>
  )
}

export default RegisterIndex