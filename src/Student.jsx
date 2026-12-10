import React from 'react'

const Student = (props) => {
  return (
    <div>
      <h2>Student name is :{props.name}</h2>
      <h2>Student age is :{props.age}</h2>
    </div>
  )
}

export default Student
