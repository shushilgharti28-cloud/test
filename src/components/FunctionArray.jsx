import React, { useState } from 'react'

function FunctionArray() {
    const[fruit, setFruit]=useState([
        "Apple",
        "Banana",
        "Orange"])
  return (
    <div>
        <h1>Fruit list </h1>
        {fruit.map((fruit ,index)=>{
        return(
                <h3 key = {index}>{index +1}.{fruit}</h3>
        )
        }
    )}
    </div>
  )
}

export default FunctionArray