import React from 'react'

const Mapdemp = () => {

    const product=["mobile", "laptop","watch"];

  return (
    <div>
      <h1>our product</h1>
      {
        
product.map((p)=>
{
    return <p>{p}</p>;
   })
   
   
      }
    </div>
  )
}

export default Mapdemp
