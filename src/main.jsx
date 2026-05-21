
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import GlobalTodoContext from './Context/GlobalContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
   <GlobalTodoContext>
     <App />
   </GlobalTodoContext>
  </BrowserRouter>
)
