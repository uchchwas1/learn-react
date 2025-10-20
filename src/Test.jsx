import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Test() {
  const [fruit, fun] = useState();
  const [fruits, func] = useState(["Apple", "Orange", "Banana"]);

  return (
    <>
      <div class="container">  
        <ul>
          {fruits.sort().map((fruit, index) => (
            <li key = {index}>{fruit}</li>
          ))}
        </ul>
     
        <input type='text' value={fruit} onChange={(e) => fun(e.target.value)}></input>
        <button id = "submit" onClick = {() => func([...fruits,fruit])}>SAVE</button>
 
      </div>
    </>
  )
}

export default Test
