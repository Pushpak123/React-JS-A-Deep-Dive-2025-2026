import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Create() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        const employee = {
            firstName,
            lastName,
            age: Number(age),
            email
        };

        fetch("http://localhost:8080/api/v1/employees", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(employee)
        })
        .then(res => {
            if (!res.ok) {
                throw new Error("Failed to create employee");
            }
            return res.json();
        })
        .then(() => navigate("/readAll"))
        .catch(err => console.log(err));
    };

    return (
        <>
            <h2>Create Employee</h2>

            First Name:
            <input type="text" onChange={e => setFirstName(e.target.value)} /><br />

            Last Name:
            <input type="text" onChange={e => setLastName(e.target.value)} /><br />

            Age:
            <input type="number" onChange={e => setAge(e.target.value)} /><br />

            Email:
            <input type="email" onChange={e => setEmail(e.target.value)} /><br />

            <button onClick={handleSubmit}>Save</button>
            <br /><br />

            <Link to="/readAll">Back</Link>
        </>
    );
}
