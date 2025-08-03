import { useState } from 'react'
import Counter from './Components/Counter'
import LoginBtn from './Components/LoginBtn'
import LogoutBtn from './Components/LogoutBtn'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name,setName] = useState('')
  const [isLoggedIn,setIsLoggedIn] = useState(false);
  const [text,setText] = useState('');
  const handleClick =()=> {
    setCount(count+1)
  }

  function handleInputChange(e) {
    setText(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("form submitted");
  }

  return (
    <>
      <Counter info = "iam lalith" handleClick = {handleClick} value={count} setName = {setName} name={name}>
        <h1>india is my country</h1>
      </Counter>

      {isLoggedIn ? (
        <LogoutBtn setIsLoggedIn={setIsLoggedIn} />
      ) : (
        <LoginBtn setIsLoggedIn={setIsLoggedIn} />
      )}


      <div>
        <form onSubmit = {handleSubmit}>
          <input text = {text} onChange={handleInputChange}></input>
          <button type ='submit'>submit</button>
        </form>
      </div>


    </>
  )

   

}

export default App
