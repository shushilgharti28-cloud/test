import React from 'react'

function ObjectNew({Spiderman}) {
  return (
    <div>
        <h1>Hi...I am Spiderman </h1>
        <h2>My Abilities: </h2>
        <ul>
            <li>Name : {Spiderman.name}</li>
            <li>Strength : {Spiderman.strength}</li>
            <li>Sense : {Spiderman.sense}</li>
            <li>DNA : {Spiderman.dna}</li>
        </ul>
    </div>
  )
}

export default ObjectNew