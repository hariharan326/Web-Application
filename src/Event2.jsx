import React from 'react'

const Event2 = () => {
    let event=()=>{
        alert('button clicked')
    }
  return (
    <div>
        <button onClick={event}>click me</button>
    </div>
  )
}

export default Event2
