import React from 'react'

const Formevent = () => {
    let value=(e)=>{
        alert('form submitted')
        e.preventDefault()
        console.log(e);
        console.log(e.target);
        
        
    }
    let handlechange=(e)=>{
        console.log("typed event:",e.target.value);
        
    }
  return (
    <div>
        <form onSubmit={value}>
            <input type="text" onChange={handlechange} />
            <button>submit</button>
        </form>
    </div>
  )
}
export default Formevent
