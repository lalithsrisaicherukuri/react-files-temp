import { useState } from 'react'

import './App.css'

function App() {

  function handleInputChange(e) {
    console.log("value till now",e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("form submitted")
  }
  return (
    <>
      <div>
        <form onSubmit={handleSubmit}>
          <input type='text' onChange={handleInputChange}></input>
          <button type='Submit'>Submit</button>
        </form>
      </div>

      <div>
        <input type='text' onPaste={()=>{alert("hey you paste")}}  onCopy={()=>{alert("hey you copy")}}></input>
      </div>
      
    </>
  )
}

export default App
