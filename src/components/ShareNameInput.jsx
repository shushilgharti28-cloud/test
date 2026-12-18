import React, { useState } from 'react'

function ShareNameInput({name,setName}) {
  return (
    <div>
        <h2>Enter Your Name :</h2>
        <input type="text" 
        value= {name}
        onChange =  {(event) => setName(event.target.value)}
        placeholder='Enter Name'
        required
          />
          <h2>Enter Your Age</h2>
        <input type="text" 
        value = {age}
        onChange =  {(event) => setAge(event.target.value)}
        placeholder='Enter age'
        required 
        />
    </div>
  )
}

export default ShareNameInput