import React, { useState } from 'react'
import './style.css'
const Card = (props) => {

  const[cart, setCart]=useState(0);
  return (
    <div className="card">
      <h1>shooping App</h1>
      <h2>Product:{props.name}</h2>
      <p>Price:{props.price}</p>
      <p>Cate:{props.cate}</p>
      <h2>Card Items:{cart}</h2>
      <button onClick={()=>setCart(cart+1)} >Add to card</button>

    </div>
  )
}

export default Card
