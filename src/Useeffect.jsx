import React, { useEffect, useState } from 'react'

const Useeffect = () => {
    let[count1,setcount1]=useState(0)
    let increment1=()=>{
        setcount1(count1 + 1)
    }
    let[count2,setcount2]=useState(0)
    let increment2=()=>{
        setcount2(count2 + 1)
    }
    useEffect(()=>{
        console.log("Counter-1 is rendered");
        },[count1]);
        useEffect(()=>{
         console.log("Counter-2 is rendered");
          },[count2]);


  return (
    <div>
      <h1> counter1:{count1}</h1>
      <button onClick={increment1} className='border'>increment</button>
      <hr />
      <h1 >counter2:{count2}</h1>
      <button onClick={increment2} className='border'>increment</button>
      
    </div>
  )
};
export default Useeffect
