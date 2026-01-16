
import { Link, useNavigate, useParams } from "react-router-dom"; 
export default function Delete(){
    const {id} = useParams();
    const navigate = useNavigate();

    const persons = JSON.parse(sessionStorage.getItem('data'));
    const person = persons.find((p) =>p.id === id);
    const deletePerson = () =>{
        if(window.confirm("are you want to delete this person")){
        const persons = JSON.parse(sessionStorage.getItem('data'));
        const newPerson = persons.filter((p) =>p.id !==id);
        sessionStorage.setItem('data',JSON.stringify(newPerson));
        navigate('/readAll')
    }
}
    return(
        <>
         <h1>{person.name} Record</h1> 
        Id: {person.id} <br /> 
        Name: {person.name} <br /> 
        Age: {person.age} <br /> 
        Address: {person.address} <br /> 
        <button onClick={deletePerson} type='button'>Delete This Record</button><br /> 
        <Link to={`/update/${person.id}`}>Update This record</Link>&nbsp; 
        <Link to='/create'>Create New Record</Link>&nbsp; 
        <Link to='/readAll'>Read All the records</Link>&nbsp;
        </>
    )
}