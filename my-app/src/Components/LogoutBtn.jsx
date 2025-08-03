import React from 'react'

const Logout = (props)=>{
    return (
        <button onClick = {()=> {props.setIsLoggedIn(false)}}>
            Logout
        </button>
    )
}


export default Logout;