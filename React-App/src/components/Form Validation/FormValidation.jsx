import React, { useState } from 'react'

const FormValidation = () => {
    const [formdata,setFormdata] = useState({
        name:"",email:"",password:""
    })
    const [errors,setErrors] = useState({});

    const validate = ()=>
    {
        const errors = {};
        if(!formdata.name.trim())
        {
            errors.name = "Name is required"
        }
        if(!formdata.email.trim())
        {
            errors.email = "Email is required" 
        }
        else  if(!/\S+@\S+\.\S+/.test(formdata.email))
        {
            errors.email = "Email is invalid";
        }

        if(!formdata.password)
        {
            errors.password = "Password is required"
        }
        else if(formdata.password.length < 6)
        {
            errors.password = "Password must be atleast 6 characters"
        }
        return errors;
    };
    const handleChange = (e)=>
    {
        setFormdata({
            ...formdata,
            [e.target.name]:e.target.value
        });
        setErrors({
            ...errors,
            [e.target.name]:""
        });
    };

    const handleSubmit = (e)=>
    {
        e.preventDefault();
        const validationErrors = validate();
        if(Object.keys(validationErrors).length === 0)
        {
            alert("Form Submitted Successfully")
        }
        else
        {
            setErrors(validationErrors);
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
        <div style={{marginTop:"20px"}}>
        <input type="text" name="name" placeholder='Name' value={formdata.name} onChange={handleChange}/>
        {errors.name && <p>{errors.name}</p> }
        </div>
        <div style={{marginTop:"20px"}}> 
        <input type="email" name="email" placeholder='Email' value={formdata.email} onChange={handleChange}/>
        {errors.email && <p>{errors.email}</p> }
         </div>
         <div style={{marginTop:"20px"}}>
        <input type='password' name="password" placeholder='Password' value={formdata.password} onChange={handleChange} />
         {errors.password && <p>{errors.password}</p> }
         </div>
        <button style={{marginTop:"20px"}} type="submit">Submit</button>
        </form>
    </div>
  )
}

export default FormValidation