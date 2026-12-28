import React, { useState } from 'react'

function ObjectState() {
  const [user, setUser] = useState({
    name: "Shushil Gharti",
    age: 25,
    city: "Gulmi",
    roll: 15
  })

  const updateAge = () => {
    setUser({
      ...user,
      age: 26
    })
  }

  return (
    <div>
      <h1>Display the profile</h1>
      <h2>Name: {user.name}</h2>
      <h2>Age: {user.age}</h2>
      <h2>City: {user.city}</h2>
      <h2>Roll: {user.roll}</h2>

      <button onClick={updateAge}>
        Update Age
      </button>
    </div>
  )
}

export default ObjectState