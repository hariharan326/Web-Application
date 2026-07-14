import React from 'react'

const Event3 = () => {
    let event=(event)=>
    {
        alert(`button clicked ${event}`)
    }
  return (
    <div>
      <button onClick={()=>{event("hari")}}>click me</button>
    </div>
  )
}

export default Event3
