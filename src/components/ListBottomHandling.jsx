
import React, { useState } from 'react'

function ListBottomHandling() {
    const [fruits, setFruits] = useState([])
    const [newfruit, setNewFruit] = useState("")

    function addFruit() {
        // Check if input is empty
        if (newfruit.trim() === "") {
            return
        }

        // Add new fruit to the array
        setFruits([...fruits, newfruit.trim()])

        // Clear input field
        setNewFruit("")
    }

    return (
        <div>
            <h1>Add the Fruit</h1>

            <input
                type="text"
                value={newfruit}
                onChange={(e) => setNewFruit(e.target.value)}
                placeholder="Enter the Fruit"
                required
            />

            <button onClick={addFruit}>
                Add Fruit
            </button>

            {fruits.map((fruit, index) => (
                <h3 key={index}>{index+1}.{fruit}</h3>
            ))}
        </div>
    )
}

export default ListBottomHandling
