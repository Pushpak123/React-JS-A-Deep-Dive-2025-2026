import axios from 'axios';
import {useState,useEffect} from 'react';
import {Link,useNavigate,useParams} from 'react-router-dom';
export default function Read(){
    const [employee,setEmployee] = useState([]);
    const {employeeId} = useParams();
    useEffect(()=>{
        const dbOperation = async()=>{
           await axios.get(`http://localhost:8080/api/v1/employees/${employeeId}`)
            .then(response => response.data)
            .then(data =>setEmployee(data))
            .catch(error =>{
                console.log(error);
            }) 
            
        }
        dbOperation();
        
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