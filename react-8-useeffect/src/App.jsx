import { useEffect, useState } from 'react'
import './App.css'
import LoggerComponent from './components/LoggerComponent'
import TimerComponent from './components/TimerComponent'

function App() {
  const [count, setCount] = useState(0)

  const [total,setTotal] = useState(1)

  //first->side effect function
  //second ->cleanup function
  //third ->comma 

  //variation 1
  useEffect(()=>{
    alert("i will run on every render")
  } )

  //variation 2
  useEffect(()=>{
    alert("i will run on only first render")
  },[])

  //variation 3
  useEffect(()=>{
    alert("i will run on only and only when count is render")
  },[count])

  //variation 4
  useEffect(()=>{
    alert("i will run on only when count or total is render")
  },[count,total])

  //variation 5
   useEffect(()=>{
    alert("count is updated")

    return () =>{
      alert("count is unmounted from URL")
    }
  },[count])


  function handleClick(){
    setCount(count + 1)
  }

  function handleClickTotal(){

    setTotal(total+1)
 }

  return (
    <div>
      <button onClick={handleClick}>
        Click me
      </button>
      <br />  
      Count is {count}
      <p></p>
      <button onClick={handleClickTotal}>
        Click me
      </button>
      <br />  
      total is {total}
      <LoggerComponent/>
       <TimerComponent/> 
    </div>
  )
}

export default App
