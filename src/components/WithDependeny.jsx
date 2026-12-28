import React, { useEffect, useState } from 'react'

function WithDependeny() {
    const [count,setcount]=useState (0);
    useEffect(() => {
       document.title=`Count:${count}`
    }, [count])
  return (
    <div>
<h1>Count:{count}</h1>

<button onClick={()=> setcount(count+1)}>Increase</button>
    </div>
  )
}

export default WithDependeny