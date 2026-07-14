import React, { createContext } from 'react'

export let secret=createContext()
const Grandpa = ({Children}) => {
    let grandtreasure={
        home:"big",
        gold:"100 bucks",

    }
  return (
    <secret.Provider value={grandtreasure}>
        {Children}
    </secret.Provider>
  )
}

export default Grandpa
