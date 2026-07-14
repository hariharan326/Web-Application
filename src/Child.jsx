import React from 'react'
import Grandchild from './Grandchild'

const Child = (props) => {
    console.log(props);
    
  return (
    <div>
      <h1>Child</h1>
      <Grandchild data3={props.data2}/>
    </div>
  )
}

export default Child
