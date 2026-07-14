import React, { useState } from 'react'

const Namestatechange = () => {
    let[name,setname]=useState("hari")
    let[age,setage]=useState(20)
    console.log(name);
    console.log(age);
    let changestate=()=>{
        setname("kamesh and dinesh and kamalesh"),
        setage(19)
    }
    
    
  return (
    <div>
      <h1 className='text-red-600'>name:{name}</h1>
      <h1>age:{age}</h1>
      <button onClick={changestate}>change data</button>

    </div>
  )
}

export default Namestatechange
