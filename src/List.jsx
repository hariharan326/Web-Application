import React from 'react'

const List = () => {
    let lifeErrors=[
        "brain not working",
        "bad body condition",
        "unluky in everything",

    ]
    console.log(lifeErrors);
    
  return (
    <div>
      <h1>life errors</h1>
      <ul>
        {lifeErrors.map((error,index) => {
            return <li key={index}>{error}</li>
      })}
      </ul>
    </div>
  )
}

export default List
