import React, { useState } from 'react'

const CounterApp = () => {

    const[count, setCount]=useState(0);

  return (
    <div>
    <h1>counter App</h1> 
    <h2>{count}</h2>
    <button onClick={()=>setCount(count+1)}>increase</button>

    </div>
  )
}

export default CounterApp
