import { useState } from "react";

function About()
{
    const [formData,setformData] = useState({
        fname:'',
        lname:'',
        email:'',
        password:'',
        address:'',
        city:'',
        sub:false
    })

    const [error,setError] = useState({});

    const onSubmitHandler = (event)=>{
        event.preventDefault();
        setError({});

        if(formData.fname === "" || formData.fname === null)
        {
            setError({
                fname:"Cannot be blank"
            })
        }
        else if(formData.password.length < 4 || formData.password.length > 9)
        {
            setError({
                pass:"Length should be betn 3 to 9"
            })
        }
        else
        {
            console.log(formData);
        }
    }



    const onchangeHandler = (event)=>{
        setformData({
            ...formData,
            [event.target.name] : event.target.type === "checkbox" ? event.target.checked : event.target.value
        })
    }

    return(
        <>
            <form onSubmit={onSubmitHandler}>
            
            <input type="text" name="fname"
            onChange={onchangeHandler}
            value={formData.fname}/><br/><br/>
            <p style={{color : 'red'}}>{error.fname}</p>

            <input type="text" name="lname"
            onChange={onchangeHandler}
            value={formData.lname}/><br/><br/>

            <input type="email" name="email"
            onChange={onchangeHandler}
            value={formData.email}/><br/><br/>

            <input type="password" name="password"
            onChange={onchangeHandler}
            value={formData.password}/><br/><br/>
            <p style={{color : 'red'}}>{error.pass}</p>

            <textarea name="address"
            onChange={onchangeHandler}
            value={formData.address}/><br/><br/>

            <select name="city"
            onChange={onchangeHandler}
            value={formData.city}>

                <option value="Pune">Pune</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Nagpur">Nagpur</option>

            </select><br/><br/>

            <input type="checkbox"
            name="sub"
            onChange={onchangeHandler}
            checked={formData.sub}/><br/><br/>

            <button>Submit</button>
        </form>

        <h6>{JSON.stringify(formData)}</h6>
        </>
    )
}
export default About;