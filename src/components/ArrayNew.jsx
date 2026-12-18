import React from 'react'

function Assignment({Movies}) {
  return (
    <div>
     <h1>Spiderman All Movies (Tom Holland)</h1>
     <ul>
      {Movies.map((Store) => 
        (<li key = {Store}>{Store}</li>))}
     </ul>
    </div>
  )
}

export default Assignment