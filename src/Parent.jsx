import React from 'react'
import Child from './Child'

const Parent = (props) => {
    console.log(props);
    
  return (
    <div>
      <h1>Parent</h1>
      <Child data2={props.data1}/>
    </div>
  )
}

export default Parent
