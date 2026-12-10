import React, { useState } from 'react'

const Employee = () => {
    const[emp, setEmp]=useState(

        {
            name:"tanuja",
            role:"java developer",
            YOE:3

        }
    );

  return (
    <div>
      <h1>User profile</h1>
      <p>name:{emp.name}</p>
       <p>role:{emp.role}</p>
       <p>YOE:{emp.YOE}</p>
    </div>
  )
}

export default Employee
