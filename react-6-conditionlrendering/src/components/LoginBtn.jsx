import React from 'react'

const LoginBtn = (props) => {
  return (
   <button onClick={()=>{props.setLoggedIn(true)}}>
     Login
   </button>
  )
}

export default LoginBtn
  