import axios from 'axios';
import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
export default function Create(){
    const [firstName, setFirstName] = useState('') 
    const [lastName, setLastName] = useState('') 
    const [age, setAge] = useState('') 
    const [email, setEmail] = useState('') 
    const navigate = useNavigate();  
    const handleSubmit = async(e) =>{
        e.preventDefault();
        console.log(firstName,lastName,email,age);
        const employee = {firstName,lastName,email,age};
        await axios.post('http://localhost:8080/api/v1/employees', employee) 
        .then(results =>{
            console.log("employee added successfully",results);
            navigate('/readAll');
        }).catch(error =>{
            console.log(error);
        })
    }   
    return(
        <>
    First Name : <input type="text" onChange={(e) => setFirstName(e.target.value)} /><br /> 
    Last Name : <input type="text" onChange={(e) => setLastName(e.target.value)} /><br /> 
    Age : <input type="number" onChange={(e) => setAge(e.target.value)} /><br /> 
    Email : <input type="email" onChange={(e) => setEmail(e.target.value)} /><br /> 
    <button onClick={handleSubmit} type='button'>Submit</button>   &nbsp;   &nbsp; 
    <button onClick={() => navigate('/')} type='button'>Cancel</button>   <br /> 
    <Link to="/readAll">Read All</Link>&nbsp; &nbsp;
        
        </>
    )
}