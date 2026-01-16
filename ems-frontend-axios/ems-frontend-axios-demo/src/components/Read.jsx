import {useState,useEffect} from 'react';
import {Link,useParams} from 'react-router-dom';
import axios from 'axios';
export default function Read(){
    const [employee,setEmployee] = useState({});
    const {employeeId} = useParams();
    useEffect(()=>{
        axios.get(`http://localhost:8080/api/v1/employees/${employeeId}`)
        .then(response =>response.data)
        .then(data => setEmployee(data))
        .catch(error =>{
            console.log(error);
        }) 
    },[employeeId])

    return(
        <>
           <h1>Employee Details</h1> 
        <p>Employee Id: {employee.employeeId}</p> 
        <p>Employee First Name: {employee.firstName}</p> 
        <p>Employee Last Name: {employee.lastName}</p> 
        <p>Employee Age: {employee.age}</p> 
        <p>Employee Email: {employee.email}</p> 
        <Link to="/create">Go to create</Link>&nbsp; 
        <Link to={`/update/${employeeId}`} >Go to update</Link>&nbsp; 
        <Link to={`/delete/${employeeId}`} >Go to delete</Link>&nbsp; 
        <Link to="/readAll">Go to read All</Link>&nbsp; 
        </>
    )
}