import React, { useState } from 'react'

const Count = () => {
    let[count,setcount]=useState(0)
    console.log(count);
    
    let counterincrement=()=>
    {
        setcount(count+1);
        
    }
  return (
    <div>
      <h1>counter:{count}</h1>
      <button onClick={counterincrement}>increment</button>
      <button onClick={()=>{setcount(count-1)}}>decrement</button>
      <button onClick={()=>{setcount(0)}}>reset</button>
    </div>
  )
}
export default Count
