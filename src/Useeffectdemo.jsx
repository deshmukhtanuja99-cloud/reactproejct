import React, { useEffect, useState } from 'react'

const Useeffectdemo = () => {
    const[count, setCount]=useState(0);

    useEffect(()=>{
        console.log("useeffect excecuted ");
    },[count]);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={()=>setCount(count+1)}>click </button>
    </div>
  )
}

export default Useeffectdemo
