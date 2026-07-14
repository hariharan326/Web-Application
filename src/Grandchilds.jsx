import React, { useContext } from 'react'
import { secret } from './Grandpa'

const Grandchilds = () => {
    let data=useContext(secret)
    console.log(data);
    
  return (
    <div>
        <h1>Grandchild</h1>
        <h1>home:{data.home}</h1>
        <h1>gold:{data.gold}</h1>
       
    </div>
  )
}

export default Grandchilds
