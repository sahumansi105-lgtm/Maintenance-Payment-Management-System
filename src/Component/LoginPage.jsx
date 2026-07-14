import React, { useState } from 'react'
import "../Component/LoginPage.css"


const Loginpage = () => {
  const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const [confirmpass, setConfrimPass] = useState();
    console.log(email)

    const handleSubmit = (event) => {
      event.preventDefault();
      if (email && password && confirmpass) {

        if(password === confirmpass){
          alert("Login successfully")
        }else{
          alert("ERR : Password & ConfirmPassword Must be Same !")
        }
      }else {
        alert("All Field are Mandatory")
      }

    }

  return (
    <div className='Login-box'>
      <form onSubmit={handleSubmit}>
        <p className='heading'> Login Page</p>
        <div className="Login-container">
          <p className='fieldName'>Email</p>
          <input type='email'  onChange={(event)=>setEmail(event.target.value)} />
          <p className={email? "data" : "noData"}>{email? "" : "Email is required"}</p> 
        </div>

        <div>
          <p className='fieldName'>Password</p>
          <input type='Password' onChange={(event)=>setPassword(event.target.value)} />
          <p className={password? "data" : "noData"}>{password? "" : "Password is required"}</p>
        </div>

        <div>
        <p className='fieldName'> confirm Password</p>
        <input type='Password' onChange={(event)=>setConfrimPass(event.target.value)} />
        <p className={confirmpass? "data" : "noData"}>{confirmpass? "" : "Confirm password is required"}</p>
        </div>
        
        <div>
          <button>Login</button>
        </div>
      </form>
    </div>
    
  )
}

export default Loginpage
