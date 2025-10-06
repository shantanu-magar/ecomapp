import { useForm } from "react-hook-form"

function About1()
{
     const {register, handleSubmit,formState:{errors}} = useForm();
     const onSubmitHandler = (data)=>{
          console.log(data);
     }
     return(
          <>
          
          <form onSubmit={handleSubmit(onSubmitHandler)}>

               <label>First Name : </label><br/>
               <input type='text' 
               {...register('fname',{required:'First Name is Mandetory'})}/><br/>
               {errors.fname && <span style={{color:'red'}}> {errors.fname.message} </span>}
               <br/>

               <label>Last Name : </label><br/>
               <input type='text' 
               {...register('lname',{required:'This is Mandetory',pattern: /^[A-Za-z]+$/i})}/><br/>
               {errors.lname && <span style={{color:'red'}}> {errors.lname.message} </span>}
               <br/>

               <label>Email : </label><br/>
               <input type='email' 
               {...register('email',{required:'Email ID is Mandetory'})}/><br/>
               {errors.email && <span style={{color:'red'}}> {errors.email.message} </span>}
               <br/>
               
               <label>Password :</label><br/>
               <input type='password' 
               {...register('password',{required:'Password is Mandetory',
               minLength:{value:3,message:"Minimum Length should be 3"},
               maxLength:{value:10,message:"Maximum length should be 10"}})}/>
               <br/>
               {errors.password && <span style={{color:'red'}}> {errors.password.message} </span>}
               <br/>

               <label>Age :</label><br/>
               <input type="text"
               {...register('age',{required:"Age is required",min:{value:18,message:'Min age should be 18'},
               max:{value:65,message:"Max age should be 65"}})}/>
               <br/>
               {errors.age && <span style={{color:'red'}}> {errors.age.message} </span>}
               <br/>

               <button>Submit</button>

          </form>
          </>
     )
}
export default About1