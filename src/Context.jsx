import React, { children, createContext } from 'react'

export let mycontext=createContext()
const Context = ({children}) => {
    let property="2cr"
  return (
   
        <mycontext.Provider value={property}>
            {children}
        </mycontext.Provider>
        
  )
}

export default Context
