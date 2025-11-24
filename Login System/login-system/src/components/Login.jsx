import React, { useState } from 'react'
import "./Register.css";
import { Container,Row,Col,Form } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState({});

  const handleSubmit = (e) =>
  {
    e.preventDefault();
    let errors = {}

    if(!email.trim())
    {
      errors.email = "Please Enter the Email"
    }
    if(!password.trim())
    {
      errors.password = "Please Enter the password"
    }
    setError(errors);
    if(Object.keys(errors).length !== 0) return;
    
    let users = JSON.parse(localStorage.getItem("userData")) || [];

    const match=  users.find((user)=>user.email === email && user.password === password)
    if(match)
    {
      alert("Login Successfull")
      localStorage.setItem("loggedUser",JSON.stringify(match));
      navigate("/home")
    }
    else
    {
      alert("Invalid Credentials")
    }

  }
  return (
    <div>
      <Container className='loginContainer'>
        <Row>
          <Col xs={12} md={6} lg={6}>
           <h1 className='loginHead'>LOGIN</h1>
           <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3 formGroup">
                  <i className="bi bi-envelope-fill  icons"></i><Form.Control type="email" placeholder='Enter Your Email' className='inputField' value={email} onChange={(e)=>setEmail(e.target.value)}/> 
                </Form.Group>
                  <p className='errorPara'>{error.email}</p>

                   <Form.Group className="mb-3 formGroup">
                 <i className="bi bi-lock-fill  icons"></i><Form.Control type='password' placeholder='Enter the Password' className='inputField' value={password} onChange={(e)=>setPassword(e.target.value)}/> 
                </Form.Group>
                 <p className='errorPara'>{error.password}</p>

                  <Form.Group className="mb-3 formGroup">
                  <button type='submit' className='loginBtn'>LOGIN</button>
                </Form.Group>

              </Form>
          </Col>
          <Col xs={12} md={6} lg={6}>
            <img src='/images/reg.jpg'/>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Login