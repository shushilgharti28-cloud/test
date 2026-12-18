import React, { useState } from 'react'

function SubmitForm() {
    const [Name, setName] = useState("");
    function handleSubmit(e) {
        e.preventDefault();
    alert( "Welcome" + "\t" + Name)
  }
  return (
    <div>
      <h1>This is a Submit Form Props Example</h1>
      <form action="" onSubmit = {handleSubmit}>
     <input type = "text"
     placeholder = 'Enter your name :'
      value = {Name}
      onChange = {(e) => setName(e.target.value)}
      required
      />
      <button type='Submit'>SUBMIT</button>
      </form>
    </div>
  )
}

export default SubmitForm