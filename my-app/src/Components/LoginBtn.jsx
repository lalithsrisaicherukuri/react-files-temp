import React from 'react'

const Login = (props)=>{
    return (
        <button onClick ={()=> {props.setIsLoggedIn(true)}}>
            Login
        </button>
    )
}


export default Login;