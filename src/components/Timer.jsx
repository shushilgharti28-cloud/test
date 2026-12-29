import React, { useEffect, useState } from 'react'

function Timer() {
    const [count, setTime] = useState(0);
    useEffect(() => {
        const timer = setInterval(() => {
            setTime(prevTime => prevTime + 1);
        }, 1000);

        return () => clearInterval(timer);
    }, []);

  return (
    <div>
        <h1>Timer:{count}</h1>

    </div>
  )
}

export default Timer