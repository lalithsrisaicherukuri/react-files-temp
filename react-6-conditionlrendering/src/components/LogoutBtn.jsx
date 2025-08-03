import React from 'react'

const LogoutBtn = (props) => {
  return (
    <button  onClick={()=>{props.setLoggedIn(false)}}>
     Logout
   </button>
  )
}

export default LogoutBtn
  