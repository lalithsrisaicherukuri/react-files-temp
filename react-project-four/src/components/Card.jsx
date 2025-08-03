import React from 'react'
import {useState} from 'react'

const Card = (props) => {

  const [final,setFinal] = useState(0);

  function handleFinal() {
    setFinal(final+1);
  }

  return (
    <>
    <div >
      {props.name}
      {props.children}
    </div>

    <button onClick={handleFinal}>{final}</button>
    </> 
  )
}

export default Card
 