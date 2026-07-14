import React, { useState } from 'react'

const Form = () => {
    let[firstname,setfirstname]=useState("");
    let submit=(e)=>{
        console.log("form submitted");
        console.log("firstname:",firstname);
        
        e.preventDefault()
        
    }
    let handlefirstname=(e)=>{
        let value=e.target.value;
        setfirstname(value)
        
    }
    
  return (
    <div>
      <h1>FORM</h1>
      <form onSubmit={submit}>
        <label htmlFor="" >firstname:</label>
        <input type="text" className='border' name="firstname" value={firstname} onChange={handlefirstname}/>
        <button className='border ml-2'>submit</button>
      </form>
    </div>
  )
}

export default Form
