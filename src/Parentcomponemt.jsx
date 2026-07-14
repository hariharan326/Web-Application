import React from 'react'
import Childcomponemt from './Childcomponemt'

const Parentcomponemt = () => {
  return (
    <div>
      <h1>parent component</h1>
      <Childcomponemt name="hari" age={20}/>
    </div>
  )
}

export default Parentcomponemt
