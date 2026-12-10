import React, { useState } from 'react'

const Product = () => {

    const[cart,setCart]=useState([
        "laptop", "mobile"
    ]);

    function addproduct()
    {
        setCart([...cart,"Headphones"]);
    }

    function removeproduct()
    {
        setCart(cart.filter((item)=> item !=="mobile"
        ));
    }
  return (
    <div>
      <h1>Shoppinh cart</h1>
      {
       cart.map((element) =>(
<p>{element}</p>
       )) }

       <button onClick={addproduct}>Add</button>
       <button onClick={ removeproduct}>remove</button>
    </div>
  )
}

export default Product
