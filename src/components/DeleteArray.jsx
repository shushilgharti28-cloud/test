
import React, { useState } from 'react'

function DeleteArray() {
    const [fruits, setFruits] = useState([
        "apple",
        "banana",
        "orange"
    ])

    function deletefruit(indexToDelete) {
        const updatedFruits = fruits.filter(
            (fruit, index) => index !== indexToDelete
        )

        setFruits(updatedFruits)
    }

    return (
        <div>
            <h1>Delete the fruit</h1>

            {fruits.map((fruit, index) => (
                <h2 key={index}>
                    <span>{fruit} </span>

                    <button onClick={() => deletefruit(index)}>
                        Delete
                    </button>
                </h2>
            ))}
        </div>
    )
}

export default DeleteArray
