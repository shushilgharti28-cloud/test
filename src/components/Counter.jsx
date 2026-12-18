import React, { useState } from 'react'
import './Counter.css'

function Counter() {
    const [count, setCount] = useState(0);
    function Increase() {
        setCount(count + 1);
    }
    function Decrease() {
        setCount(count - 1);
    }
    function Reset() {
        setCount(0);
    }

    return (
        <div>
            <h1>This is a Counter Props</h1>
            <button className='Button1' onClick={Increase}>
                +
            </button>

            <h1 className='Color' > 
                {count} 
            </h1>
            
            <button className = 'Button2' onClick={Decrease}>
                -
            </button>

            <button className = 'Reset' onClick = {Reset}>
                Reset
            </button>

        </div>
    )
}

export default Counter