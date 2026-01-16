import axios from 'axios';
import {useState,useEffect} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
export default function Delete(){
     const {employeeId} = useParams(); 
    const [employee, setEmployee] = useState({}); 
    const navigate = useNavigate(); 

    useEffect(()=>{
        const dbOperation = async() =>{
             await axios.get(`http://localhost:8080/api/v1/employees/${employeeId}`)
            .then(response => response.data)
            .then(data =>setEmployee(data))
            .catch(error =>{
                console.log(error);
            }) 
        }
        dbOperation();
    },[employeeId])

    const handleDelete = async() =>{
        if(window.confirm("are you want to delete employee?"))
        {
               await axios.delete(`http://localhost:8080/api/v1/employees/${employeeId}`)
               .then(response =>response.data)
               .then(data =>console.log(data))
               .catch(error =>{
                console.log(error);
               }) 
               navigate('/readAll');

        }

    }
    return(
        <>
     <h1>Employee Details</h1> 
        <p>Employee Id: {employee.employeeId}</p> 
        <p>Employee First Name: {employee.firstName}</p> 
        <p>Employee Last Name: {employee.lastName}</p> 
        <p>Employee Age: {employee.age}</p> 
        <p>Employee Email: {employee.email}</p> 
        <button onClick={handleDelete} type='button'>Delete</button><br /> 
        <Link to="/create">Go to create</Link>&nbsp; 
        <Link to={`/update/${employeeId}`} >Go to update</Link>&nbsp; 
        <Link to={`/read/${employeeId}`} >Go to read</Link>&nbsp; 
        <Link to="/readAll">Go to read All</Link>&nbsp; 
        
        </>
    )
}