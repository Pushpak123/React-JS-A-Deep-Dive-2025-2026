import React from 'react';
import {useState} from 'react';

export const JsonForm = () =>{

  const [firstName, setFirstName] = useState(''); 
  const [password, setPassword] = useState(''); 
  const [address, setAddress] = useState(''); 
  const [education, setEducation] = useState(); 
  const printData = () => { 
    const person = { 
      firstName, 
      password, 
      address, 
      education 
    } 
    console.log(person); 
  } 

    return(
        <>
        First Name : <input type='text'  
                              value={firstName} 
                              placeholder='Enter your name' 
                              onChange={(e) => setFirstName(e.target.value)} /> 
          <br /> 
          Password : <input type='password' 
                            value={password} 
                            placeholder='Enter your password' 
                            onChange={(e) => setPassword(e.target.value)} /> 
          <br /> 
          Address : <textarea value={address} 
                              placeholder='Enter your address' 
                              onChange={(e) => setAddress(e.target.value)} /> 
          <br /> 
          Education :  
          <select value={education} 
                  onChange={(e) => setEducation(e.target.value)}> 
                  <option value=''>Select</option> 
                  <option value='B.Tech'>B.Tech</option> 
                  <option value='M.Tech'>M.Tech</option> 
                  <option value='B.A'>B.A</option> 
                  <option value='M.A'>M.A</option> 
          </select> 
           <br /> 
          <button onClick={printData}  
                  type='button'>Click me</button> 
      </>) 
} 