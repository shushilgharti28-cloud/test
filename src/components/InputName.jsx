import React,{useState} from 'react'

function InputName() {
     const [name, setName] = useState("");
  return (
    <div>
        <h1>This is Input Text Example</h1>
        <input type="text" 
        value = {name}
        onChange = {(e) => setName(e.target.value)} />
        <h2>Name : {name} </h2>
    </div>
    
  )
}

export default InputName