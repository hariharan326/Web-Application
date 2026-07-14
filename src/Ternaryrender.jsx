import React from 'react'
import Register from './Register';
import Loggedin from './Login';

const Ternaryrender = () => {
    let login=false;
  return (
    <div>
      <h1>ternary operator</h1>
      {login ? <Loggedin/> : <Register/>}
    </div>
  )
}

export default Ternaryrender
