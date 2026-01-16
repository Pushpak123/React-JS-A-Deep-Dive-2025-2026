import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ReadAll() {
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        fetch("http://localhost:8080/api/v1/employees")
            .then(res => res.json())
            .then(data => setEmployees(data)) // ✅ FIXED
            .catch(err => console.log(err));
    }, []);

    return (
        <>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First</th>
                        <th>Last</th>
                        <th>Age</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.employeeId}>
                            <td>{emp.employeeId}</td>
                            <td>{emp.firstName}</td>
                            <td>{emp.lastName}</td>
                            <td>{emp.age}</td>
                            <td>{emp.email}</td>
                            <td>
                                <Link to={`/read/${emp.employeeId}`}>Read</Link> |
                                <Link to={`/update/${emp.employeeId}`}>Update</Link> |
                                <Link to={`/delete/${emp.employeeId}`}>Delete</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <Link to="/create">Create Employee</Link>
        </>
    );
}
