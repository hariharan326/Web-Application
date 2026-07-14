import React from 'react'

const Childcomponemt = (props) => {
    console.log(props);
    let{name,age}=props
  return (
    <div>
      <h1>child component</h1>
      <h3>name:{props.name}</h3>
      <h3>age:{props.age}</h3>
      <h3>name:{name}</h3>
      <h3>age:{age}</h3>
      

    </div>
  )
}

export default Childcomponemt
