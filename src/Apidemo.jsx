import React, { useEffect, useState } from 'react'

const Apidemo = () => {
const[user,setUser]=useState([]);


    useEffect(() =>{

fetch("https://jsonplaceholder.typicode.com/users")

  .then(response => response.json())
  .then(data =>{
   setUser(data);
  })
  .catch(error =>{
console.log(error)
});
},[]);

  return (
    <div>
      <h1>userslist</h1>
      {
user.map((element)=>(
<div key={element.id}>
<h3>{element.name}</h3>
<p>{element.email}</p>
    </div>
     )) }
    </div>
  )
}

export default Apidemo
