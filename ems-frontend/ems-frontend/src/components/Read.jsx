import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function Read() {
    const { employeeId } = useParams();
    const [employee, setEmployee] = useState({});

    useEffect(() => {
        fetch(`http://localhost:8080/api/v1/employees/${employeeId}`)
            .then(res => res.json())
            .then(data => setEmployee(data))
            .catch(err => console.log(err));
    }, [employeeId]);

    return (
        <>
            <h2>Employee Details</h2>
            <p>ID: {employee.employeeId}</p>
            <p>First Name: {employee.firstName}</p>
            <p>Last Name: {employee.lastName}</p>
            <p>Age: {employee.age}</p>
            <p>Email: {employee.email}</p>

            <Link to="/readAll">Back</Link> |{" "}
            <Link to={`/update/${employee.employeeId}`}>Update</Link> |{" "}
            <Link to={`/delete/${employee.employeeId}`}>Delete</Link>
        </>
    );
}
