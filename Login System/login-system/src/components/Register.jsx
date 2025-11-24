import React, { useState } from 'react'
import "./Register.css";
import {Container,Row,Col,Form} from "react-bootstrap"
import { useNavigate } from 'react-router-dom';
import {Link} from "react-router-dom"

const Register = () => {
  const navigate = useNavigate();
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [phone,setPhone] = useState("");
  const [error,setError] = useState({});
  const [existsMsg,setExistsMsg] = useState("")

  const handleSubmit = (e) =>
  {
    e.preventDefault();

    let errors = {}
    if(!name.trim())
    {
      errors.name = "Name is required"
    }
    if(!email.trim())
    {
      errors.email = "Email is required"
    }
    else if(!/\S+@\S+\.\S+/.test(email))
    {
      errors.email = "Enter a valid Email"
    }
    if(!password.trim())
    {
      errors.password = "Password is required"
    }
    else if(password.length < 6)
    {
      errors.password = "Password Must be atleast 6 characters"
    }
    else if(!/\d/.test(password))
    {
      errors.password = "Password Must contain atleast one number"
    }
    if(!phone.trim())
    {
      errors.phone = "Phone number is required"
    }
    else if(!/^[0-9]{10}$/.test(phone))
    {
      errors.phone = "Phone number must be 10 digits"
    }
    setError(errors)
    if(Object.keys(errors).length !== 0) return;

      const userData = {name,email,password,phone}

      //Use an array to store multiple users
      let users = JSON.parse(localStorage.getItem("userData")) || [];

      const userExist = users.some((user)=> user.email === email)

      if(userExist)
      {
        setExistsMsg("User Already Exists");
        alert(existsMsg);
        return; //important:stop execution
      }
      //Add new user to array
      users.push(userData);

      //Save Updated array back to localstorage
      localStorage.setItem("userData",JSON.stringify(users));
        
      alert("Successfully Registred");
      navigate("/login")
    }

  return (
    <div>
      <Container className='registerContainer'>
        <Row>
          <Col xs={12} md={6} lg={6}>
           <h1 className='signHead'>SIGN UP</h1>
             <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3 formGroup">
                   <i className="bi bi-person-fill icons"></i><Form.Control type="text" placeholder='Enter your Fullname' className='inputField' value={name} onChange={(e)=>setName(e.target.value)} />  
                </Form.Group>
                 <p className='errorPara'>{error.name}</p>

                 <Form.Group className="mb-3 formGroup">
                   <i className="bi bi-envelope-fill  icons"></i><Form.Control type="email" placeholder='Enter your Email' className='inputField' value={email} onChange={(e)=>setEmail(e.target.value)}/> 
                </Form.Group>
                 <p className='errorPara'>{error.email}</p>

                 <Form.Group className="mb-3 formGroup">
                   <i className="bi bi-lock-fill  icons"></i><Form.Control type="password" placeholder='Enter the password' className='inputField' value={password} onChange={(e)=>setPassword(e.target.value)}/>
                </Form.Group>
                <p className='errorPara'>{error.password}</p>

                 <Form.Group className="mb-3 formGroup">
                    <i className="bi bi-telephone-fill  icons"></i><Form.Control type='text' placeholder='Enter your Phone Number' className='inputField' value={phone} onChange={(e)=>setPhone(e.target.value)}/>
                </Form.Group>
                <p className='errorPara'>{error.phone}</p>
                <Form.Group className="mb-3">
                    <button type='submit' className='regBtn'>REGISTER</button>   
                </Form.Group>

                 <Form.Group className="mb-3 loginLink">
                    <Link to={"login"}>Login</Link>        
                </Form.Group>
              </Form>
          </Col>
          <Col xs={12} md={6} lg={6}>
          <img src="/images/reg.jpg"/>
          </Col>
        </Row>
      </Container>
     
    </div>
  )
}
export default Register