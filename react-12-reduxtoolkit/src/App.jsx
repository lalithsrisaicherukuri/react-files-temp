import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useRef } from 'react'
import { useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)
  let val = useRef(0);



  function handleIncrement() {
      val.current = val.current+1;
      console.log("value of current :",val.current)
      setCount(count+1)
  }

  useEffect(()=>{
    console.log("i got rendered again");
  })

  return (
    <>
      
      <div>
          <button onClick={handleIncrement}>Increment</button>
          <br/>
          <div>
            Count is {count}
          </div>
      </div>
    </>
  )
}

export default App
