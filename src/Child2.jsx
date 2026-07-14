import React from 'react'

const Child2 = (props) => {
    console.log(props);
    let{ename,age,eid}=props.employee
  return (
    <div>
      <h1>child component</h1>
        <h3>name:{ename}</h3>
        <h3>age:{age}</h3>
        <h3>employee id:{eid}</h3>
    </div>
  )
}

export default Child2
