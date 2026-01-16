import axios from 'axios';
import {useState} from 'react';
export default function Test14(){
    const [firstName, setFirstName] = useState(''); 
    const [email, setEmail] = useState(''); 
    const [password, setPassword] = useState(''); 
    const handleSubmit = (e) =>{
        e.preventDefault();
        const formData=new FormData();
        formData.append('firstName',firstName);
        formData.append('email',email);
        formData.append('password',password);
         axios.post('http://localhost:8080/api/v1/test/t14', formData)
         .then(response =>console.log(response.data))
         .catch(error =>{
            console.log(error);
         })

    }
    return(
        <>
         First Name: <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} 
/><br /> 
        Email: <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} /><br /> 
        Password: <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} 
/><br /> 
        <button onClick={handleSubmit} type='button'>Submit</button> 
        </>
    )
}