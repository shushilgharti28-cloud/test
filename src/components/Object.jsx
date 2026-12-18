import React from 'react'

function Object({Student}) {
  return (
    <div>
        <h1>This is a Object Props</h1>
        <h3>Students</h3>
        <p>Name : {Student.Name}</p>
        <p>Age : {Student.Age}</p>
        <p>Course : {Student.Course}</p>
    </div>
  )
}

export default Object