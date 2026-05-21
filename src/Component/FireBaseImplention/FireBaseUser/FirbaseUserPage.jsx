import React, { useContext,useEffect} from 'react'
import { todoContext } from '../../../Context/GlobalContext';
import { db, logout } from '../FireBaseConfigur/FireBaseConfig';
import { collection, getDocs, query, where } from 'firebase/firestore';
import './FireBaseUnAuth.css'

const FirbaseUserPage = () => {
const {Users,userInfo, setUserInfo,setProfilePage} = useContext(todoContext)
async function fetchUserDetails() {
  try {
    const   userQuery = query(collection(db,'Users'), where('uid','==', Users?.uid))
    const extractUserCurrentDocument = await getDocs(userQuery)
    const data = extractUserCurrentDocument.docs[0].data()
    setUserInfo(data)
  } catch (error) {
    console.log(error);
    
  }
}
useEffect(() =>{
  if(Users?.uid) fetchUserDetails()
},[Users?.uid])

function handleLogout() {
  logout();
  setProfilePage(false)
  setUserInfo(null)
}

  const userName = userInfo?.name.charAt(0).toUpperCase() + userInfo?.name.slice(1).toLowerCase()

// console.log(userInfo);

  return (
    <div className='user-container'>
       <div className="profile-header">
         <h1>profile</h1>
        <h2 onClick={() => setProfilePage(false)}>X</h2>
       </div>

         {
          userInfo ? 
          <div className="profileDisplay">
          <p>User name: <span>{userName}</span></p>
          <p>User email: <span>{userInfo?.email}</span></p>
        </div> : null
         }
        <button className='' onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default FirbaseUserPage