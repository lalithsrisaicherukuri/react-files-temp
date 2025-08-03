import { useState } from 'react'
import Card from './components/Card'
import Button from './components/Button'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count+1);
  }

  return (
    <>

     <Button handleClick={handleClick}
      text = "click me">
        <h1>{count}</h1>
      </Button> 
    
    <Card name="lalith sri sai">
      <h1>this is my game</h1>
      <p>Thank you lovebabbar</p>
      <p>Code help</p>
    </Card>

    <Card>
      <p>MANIT BHOPAL</p>
    </Card>
    </>
  )
}

export default App
