import { useContext, useState } from "react"
import { BsCrosshair } from "react-icons/bs"
import { todoContext } from "../../Context/GlobalContext"
import './auh.css'
import Auth from "./Auth"

const Login = () => {
    const
    const [currentState, setCurrentState] = useState('Sign-In')
    const {setLoginPage} = useContext(todoContext)
        const [registerFormData, setRegisterFormData] = useState({
        name : '',
        email: '',
        password : ''
    })
    const [loginFormData, setLoginFormData] = useState({
        email: '',
        password : ''
    })
    
  return (
    <div className='login-container'>
       <form className="login-popup-container">
        <div className="login-popup-title">
            <h1>{currentState}</h1>
            <button onClick={() => setLoginPage(false)}>X</button>
        </div>
        {currentState === 'Sign-In'? <p className="p-text">Welcome back</p> : <p className="p-text">Sign-up to get started</p>}
        <div className="login-popup-input">

            {currentState === 'Sign-In' ? null : <input 
            type="text" 
            name="name" 
            id="name" 
            placeholder="Enter your name" required
             />}
            <input 
            type="email" 
            name="email" 
            id="email"  
            placeholder="Enter your email" 
            required/>

            <input 
            type="password" 
            name="password" 
            id="password" 
            placeholder="Enter your password" required />
        </div>

        <div className="login-popup-conditions">
            <input 
            type="checkbox" 
            name="check" id="check" 
            required />
            <p> I agree to the terms of use & privacy policy.</p>
        </div>
        <button className="btn">{currentState ==='Sign-Up'?'Create account':'Login'}</button>
        <div className="dyna">
            {currentState === 'Sign-In'?
            <p>Create a new account? <span onClick={() => setCurrentState('Sign-Up')}>Click here</span></p>
            :<p>Already have an account? <span onClick={() => setCurrentState('Sign-In')}>Login here</span></p>
            }
        </div>
       </form>
    </div>
  )
}

export default Login