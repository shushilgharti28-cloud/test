import React from 'react'

function FunctionProps({handleClick},{showMessage}) {
  return (
    <div>
      <button onClick={handleClick}>DoomsDay
      </button>
      <button onClick={showMessage}> Hello Friends
      </button>
    </div>
  )
}

export default FunctionProps