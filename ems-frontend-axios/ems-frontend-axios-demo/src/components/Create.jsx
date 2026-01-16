import {useNavigate,Link} from 'react-router-dom';
import {useState} from 'react';
import axios from 'axios';
export default function Create(){
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState(''); 
    const [age, setAge] = useState(''); 
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) =>{

        e.preventDefault();
        console.log(firstName,lastName,age,email);
        const employee = {firstName,lastName,age,email};
         axios.post('http://localhost:8080/api/v1/employees', employee)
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