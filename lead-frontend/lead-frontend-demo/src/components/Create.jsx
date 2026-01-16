import axios from 'axios';
import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import { createLead } from './LeadService';
export default function Create(){
    const [name, setName] = useState(''); 
    const [mobileNumber, setMobileNumber] = useState(''); 
    const [email, setEmail] = useState(''); 
    const [status, setStatus] = useState('new'); 
    const navigate = useNavigate(); 

    const handleSubmit = (e) =>{
        e.preventDefault();
        const lead = {name,mobileNumber,email,status};
        createLead(lead)
        .then((results) =>{
            console.log("lead added successfully",results)
        }).catch(error =>{
            console.log(error);
        })
        navigate('/readAll');

    }
    return(
        <>
    <h1>Create</h1> 
    Name: <input type='text' onChange={(e) => setName(e.target.value)}  /> <br /> 
    Mobile Number: <input type='number' onChange={(e) => setMobileNumber(e.target.value)}/> <br /> 
    Email Id: <input type='email' onChange={(e) => setEmail(e.target.value)} /> <br /> 
    <button onClick={handleSubmit} type='button'>Submit</button>   &nbsp;   &nbsp; 
    <button onClick={() => navigate('/')} type='button'>Cancel</button>   <br /> 
    <Link to="/readAll">Read All</Link>&nbsp; &nbsp; 
        </>
    )
}