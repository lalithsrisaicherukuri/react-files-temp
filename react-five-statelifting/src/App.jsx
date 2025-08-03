import { useState } from 'react'
import Card1 from './components/Card1'
import Card2 from './components/Card2'
import './App.css'

function App() {
  const [name, setName] = useState('lalith')

  return (
    <>
      <div>
       <Card1 title = "Card1" name={name}/>
       <Card2 title = "Card2" setName={setName}/>
      </div> 
    </>
  ) 
}

export default App
