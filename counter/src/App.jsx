import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
// let counter =15;
let [counter, setCounter]= useState(15);

const addValue=()=>{
if(counter===20){
  return;
}else{
  counter +=1;
  setCounter(counter);
}
    // console.log("Clicked",counter);
}
const removeValue=()=>{
  if(counter===0){
    return 
  }else{
      setCounter(counter-1)
  }
}
  return (
    <>
    <h1>Counter </h1>
    <h2>Counter value :{counter}</h2>
    <button onClick={addValue}>Add value</button> 
    <br />
    <br/>
    <button onClick={removeValue}>Remove value</button>
     <p>footer: {counter}</p>
    </>
  )
}

export default App
