import React , {useState} from 'react'


function Password() {
    const [show, setshow] = useState(false);
  return (
    <div>
        <h1>This is a Password Example</h1>
        <input type = {show ? "text":"password"}  placeholder='Enter Your Password'/>
        <button onClick={() => setshow(!show)}>
            {show ? "Hide Password":"Show Password"}
        </button>
    </div>
  )
}

export default Password