import React, { useContext } from 'react'
import { mycontext } from './Context';

const Consumer2 = () => {
    let data2=useContext(mycontext)
        console.log("consumer2:",data2);
  return (
    <div>
      <h1>consumer 2:{data2}</h1>
    </div>
  )
}

export default Consumer2
