import React from 'react'

const Card2 = (props) => {
  return (
    <div>
     <input type = "text" onChange = {(e)=>{props.setName(e.target.value)}}></input>
    </div>
  )
}

export default Card2
 