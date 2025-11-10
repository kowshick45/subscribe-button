import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [click, setClick] = useState(false);
  const [count, setcount] = useState(0);  
  const clickbtn = () =>
    { if(!click)
      setClick(true);
      else
      setClick(false);
    }

    
   if(count<0)
     setcount(0);


  return (
    <>
      <button onClick = {clickbtn} className={ click?"clicked":"unclicked"} id='click'>{click?"subscibed":"subscribe"}</button>
               <br></br>
      <button onClick={() => setcount((count) => count+1)} id='countA' > + </button>
      <button onClick={() => setcount((count) => count-1)} id='countS' > - </button>
      <br></br>
      <h2  class = 'copr'>count {count}</h2>
      
       </>
  )
}

export default App
