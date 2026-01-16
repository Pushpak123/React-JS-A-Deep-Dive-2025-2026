import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function Update() {
    const { employeeId } = useParams();
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');

    // 🔍 DEBUG (keep for now)
    console.log("Update employeeId:", employeeId);

    useEffect(() => {
        // 🛑 STOP if employeeId is missing
        if (!employeeId) {
            console.error("employeeId is undefined – routing issue");
            return;
        }

        fetch(`http://localhost:8080/api/v1/employees/${employeeId}`)
            .then(res => res.json())
            .then(data => {
                setFirstName(data.firstName || '');
                setLastName(data.lastName || '');
                setAge(data.age || '');
                setEmail(data.email || '');
            })
            .catch(err => console.log(err));
    }, [employeeId]); // ✅ MUST depend on employeeId

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!employeeId) return;

        const employee = {
            employeeId: Number(employeeId), // ✅ ensure Long
            firstName,
            lastName,
            age: Number(age),
            email
        };

        fetch(`http://localhost:8080/api/v1/employees/${employeeId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(employee)
        })
        .then(() => navigate('/readAll'))
        .catch(err => console.log(err));
    };

    return (
        <>
            First Name :
            <input value={firstName} onChange={e => setFirstName(e.target.value)} /><br />

            Last Name :
            <input value={lastName} onChange={e => setLastName(e.target.value)} /><br />

            Age :
            <input value={age} onChange={e => setAge(e.target.value)} /><br />

            Email :
            <input value={email} onChange={e => setEmail(e.target.value)} /><br />

            <button onClick={handleSubmit} type="button">Update</button>
            &nbsp;&nbsp;
            <button onClick={() => navigate('/readAll')} type="button">Cancel</button>
            <br />

            {/* 🛑 prevent invalid links */}
            {employeeId && (
                <>
                    <Link to={`/read/${employeeId}`}>Go to Read</Link>&nbsp;
                    <Link to={`/delete/${employeeId}`}>Go to Delete</Link>&nbsp;
                </>
            )}

            <Link to="/create">Go to Create</Link>&nbsp;
            <Link to="/readAll">Go to Read All</Link>
        </>
    );
}
