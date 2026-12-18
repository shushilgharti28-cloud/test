import React from 'react'

function LoginStatus() {
    const[isLoggedIn, setIsLoggedIn]= useState(false);

    function handleLogin(){
        setIsLoggedIn(true)

    }
    if(isLoggedIn){
        return(
            <div> 
              <h1> Welcome to the Page </h1>
            <button onClick={()=>setIsLoggedIn(false)}> LOGOUT </button>
            </div>
        )
    }
  return (
    <div>
      <h1>Please Login </h1>
     <button onClick={handleLogin}>LOGIN</button>
    
    </div>
  )
}

export default LoginStatus