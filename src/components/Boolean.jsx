import React from 'react'

function Boolean(isActive,isAvailable,isPass) {
  return (
    <d>
        <h1>This is a example of the boolean props</h1>
        <p>{isActive ? "Yes" : "No"}</p>
        <p>{isPass ? "Yes" : "No"}</p>
        <p>{isAvailable ? "Yes" : "No"}</p>
    </d>
  )
}

export default Boolean