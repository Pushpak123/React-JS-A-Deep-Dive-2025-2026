import axios from 'axios';
import {useState,useEffect} from 'react';
import {useParams,Link,useNavigate} from 'react-router-dom';
export default function ReadAll(){
    const [employees,setEmployees] = useState([]);
    
    useEffect(() =>{
         const dbOperation = async () => { 
             await axios.get("http://localhost:8080/api/v1/employees")
             .then(response =>response.data)
             .then(data =>
                setEmployees(data)
             ).catch(error =>{
                console.log(error)
             })
         }
             dbOperation();
    },[])

    return(
        <>
        <table border='1'> 
            <thead> 
                <tr> 
                    <th>Employee Id</th> 
                    <th>First Name</th> 
                    <th>Last Name</th> 
                    <th>Age</th> 
                    <th>Email</th> 
                    <th>Read</th> 
                    <th>Update</th> 
                    <th>Delete</th> 
                </tr> 
            </thead> 
            <tbody> 
        {employees.map((emp) =><tr key={emp.employeeId}> 
            <td>{emp.employeeId}</td> 
            <td>{emp.firstName}</td> 
            <td>{emp.lastName}</td> 
            <td>{emp.age}</td> 
            <td>{emp.email}</td> 
            <td><Link to={`/read/${emp.employeeId}`}>Read</Link></td> 
            <td><Link to={`/update/${emp.employeeId}`}>Update</Link></td> 
            <td><Link to={`/delete/${emp.employeeId}`}>Delete</Link></td> 
        </tr>)}     
            </tbody> 
        </table> 
        <Link to="/create">Create Employee</Link>     
        </>
    )
}