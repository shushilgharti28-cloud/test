import React, { useEffect, useState } from 'react'

function WithOutDependency() {

const [count,setcount]=useState(0);
useEffect(()=>{
    console.log("Counter Render every time")
})
  return (
    <div>
     <h1>{count}</h1>
     <button onClick={()=> setcount(count+1)}>Increase</button>


    </div>
  )
}

export default WithOutDependency