import React, { useContext } from 'react'
import { mycontext } from './Context'

const Consumer1 = () => {
    let data1=useContext(mycontext)
    console.log("consumer1:",data1);
    
  return (
    <div>
      <h1>consumer 1:{data1}</h1>
    </div>
  )
}

export default Consumer1
