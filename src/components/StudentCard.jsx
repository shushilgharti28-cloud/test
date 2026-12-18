import React from 'react'

function StudentCard(props) {
  return (
    <div>
       <h1>Student Name : {props.name}</h1>
      <p>Age : {props.age}</p>
      <p>Course : {props.course}</p>
    </div>
  )
}

export default StudentCard