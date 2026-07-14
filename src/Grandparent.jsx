import React from 'react'
import Parent from './Parent'

const Grandparent = () => {
    let property="2cr"
  return (
    <div>
        <h1>grand Parent</h1>
      <Parent data1={property}/>
    </div>
  )
}

export default Grandparent
