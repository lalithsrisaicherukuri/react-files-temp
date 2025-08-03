import React from 'react'

const Button = (props) => {
  return (
    <>
    <button onClick={props.handleClick} >{props.text}</button>
       {props.children}
    </>
  )
}

export default Button
 