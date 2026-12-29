import React from 'react'

function AssignementDependency({name,setName})  {
  

  return (
    <div>
<h1>Enter Your Name</h1>
<input type="text"
placeholder='Enter Your Name'
value={name}
onChange={(e)=>setName(e.target.value)}

 />


    </div>
  )
}

export default AssignementDependency