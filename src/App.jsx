import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
 <div>
  <form>
    <label>Username: </label>
    <input type='text' placeholder='enter username'/>
    <br></br><br/>
    <label>Email: </label>

    <input type='email' placeholder='enter email'/>
        <br /><br/>
    <label>Password: </label>

    <input type='text' placeholder='enter password'/>
    <br/><br/>
    <button>Submit</button>
  </form>
 </div>
  )
}

export default App
