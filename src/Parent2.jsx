import React from 'react'
import Child2 from './Child2'

const Parent2 = () => {
    let employee={
        ename:"hari",
        age:20,
        eid:101

    }
  return (
    <div>
      <h1>parent component</h1>
      <Child2 employee={employee}/>
    </div>
  )
}

export default Parent2
