import { useState } from "react";

function Login()
{
    const[username,setUsername] = useState("Shantanu");

    const onSubmitHandler = (event)=>{
        event.preventDefault();
        console.log(username);
    }

    const onchangeHandler = (event)=>{
        setUsername(event.target.value);
        console.log(username);
    }
    return(
        <>
        <form onSubmit={onSubmitHandler}>
            <input type="text" 
            name="username"
            onChange={onchangeHandler}
            value={username}/>
            <button>Submit</button>
        </form>
        </>
    )
}
export default Login;