import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useRef } from 'react'
import { useEffect } from 'react'

function App() {
  // const [count, setCount] = useState(0)
  // let val = useRef(0);
  //  let btnref = useRef();


  // function handleIncrement() {
  //     val.current = val.current+1;
  //     console.log("value of current :",val.current)
  //     setCount(count+1)
  // }

  // function changeColour(){
  //   btnref.current.style.backgroundColor = "red"
  // }

  // useEffect(()=>{
  //   console.log("i got rendered again");
  // })


  const [time,setTime] = useState(0);

  let timeRef = useRef(null);

  function startTimer(){
    timeRef.current = setInterval(()=>{
      setTime(time=>time+1)
    },1000);
  }

  function stopTimer(){
    clearInterval(timeRef.current);
    timeRef.current=null;
  }

  function resetTimer(){
    stopTimer();
    setTime(0);
  }


  return (
    <>
      
      <div>
          <button ref={btnref} onClick={handleIncrement}>Increment</button>
          <br/>
          <button onClick={changeColour}>Change colour of 1st button</button>
          <br/>
          <div>
            Count is {count}
          </div>
      </div>


      <div>
        
        <h1>Stopwatch : {time} seconds</h1>
        <button onClick={startTimer}>
          Start
        </button>
        <br/>
        <button onClick={stopTimer}>
          Stop
        </button>
        <br/>
        <button onClick={resetTimer}>
          Reset
        </button>
      </div>


    </>
  )
}

export default App
