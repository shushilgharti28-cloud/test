import React, { useEffect } from 'react'

function EmptyDependency() {
    useEffect(() => {
        console.log("Component Mounted");
    }, [])

  return (
    <div>
   <h1>Empty Dependency</h1>

        
    </div>
  )
}

export default EmptyDependency