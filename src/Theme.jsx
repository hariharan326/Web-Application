import React, { useState } from 'react'

const Theme = () => {
    let[mode,setmode]=useState(true);
    let themehandle=()=>{
        setmode(!mode)
    }
  return (
    <div className={`w-[100vw] h-[100vh] ${mode ? "bg-white text-black":"bg-black text-white"}`}>
      <h1>{mode ? "light theme" : " dark theme"}</h1>
      <button onClick={themehandle} className='border pl-1 bg-blue-500'>{mode ? "change to dark theme" : " change to light theme"}</button>
    </div>
  )
}

export default Theme
