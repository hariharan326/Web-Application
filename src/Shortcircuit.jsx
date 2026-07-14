import React from 'react'

const Shortcircuit = () => {
    let mood=true;
  return (
    <div>
        <h1>short circuit</h1>
      {mood && <h1>feeling good</h1> }
    </div>
  )
}

export default Shortcircuit
