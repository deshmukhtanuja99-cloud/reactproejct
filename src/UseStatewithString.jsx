import React, { useState } from 'react'

const UseStatewithString = () => {
    const[name, setName]=useState("tanuja");
  return (
    <div>
      <h2>hello {name}</h2>
      <button onClick={()=>setName("pooja")}>change name</button>
    </div>
  )
}

export default UseStatewithString
