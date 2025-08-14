import { useState } from 'react'
import Navbar from './components/Navbar'
import Manager from './components/Manager'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/> 
     <Manager/>
     <div className='font-bold'>hey i am home</div>
    </>
  )
}

export default App
