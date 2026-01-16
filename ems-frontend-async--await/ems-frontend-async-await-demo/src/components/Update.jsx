import axios from 'axios';
import {useState,useEffect} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
export default function Update(){
     const {employeeId} = useParams(); 
    const [firstName, setFirstName] = useState('') 
    const [lastName, setLastName] = useState('') 
    const [age, setAge] = useState('') 
    const [email, setEmail] = useState('') 
    const navigate = useNavigate();  

    useEffect(()=>{
        const dbOperation = async() =>{
            await axios.get(`http://localhost:8080/api/v1/employees/${employeeId}`) 
            .then(response => response.data)
            .then(data =>{
                setFirstName(data.firstName);
                setLastName(data.lastName);
                setEmail(data.email);
                setAge(data.age);
          }  ).catch(error =>{
                console.log(error);
            })
        }
        dbOperation();

    },[employeeId])

    const handleSubmit = async(e) =>{
        e.preventDefault();
        console.log(employeeId,firstName,lastName,email,age);
        const employee = {employeeId,firstName,lastName,email,age};
        await axios.put(`http://localhost:8080/api/v1/employees/${employeeId}`, employee)
        .then(results =>{
            console.log("employee updated successfully:",results)
            navigate('/readAll')
        })
            .catch(error =>{
                console.log(error);
            })
        
        }
    
    return(
        <>
    First Name : <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} /><br 
/> 
    Last Name : <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} /><br /> 
    Age : <input type="number" value={age} onChange={(e) => setAge(e.target.value)} /><br /> 
    Email : <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /><br /> 
    <button onClick={handleSubmit} type='button'>Update</button>   &nbsp;   &nbsp; 
    <button onClick={() => navigate('/')} type='button'>Cancel</button>   <br /> 
    <Link to="/create">Go to create</Link>&nbsp; 
    <Link to={`/read/${employeeId}`} >Go to Read</Link>&nbsp; 
    <Link to={`/delete/${employeeId}`} >Go to delete</Link>&nbsp; 
    <Link to="/readAll">Go to read All</Link>&nbsp;
        </>
    )
}