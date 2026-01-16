import {useState} from 'react';
import PersonChild from './PersonChild';
export default function ArrayOfPersonInsideJsonDemo(){
    const [persons,setPersons] = useState([]);
    const callToAPI = () =>{
         fetch('http://localhost:8080/api/test/t9') 
         .then(response =>console.log(response))
         .then(data =>{
            console.log(data.members);
            setPersons(data.members);
         }).catch(error =>{
            console.log(error);
         })

    }
    return(
        <>
           {persons.map(person =><PersonChild person={person}/>)} 
        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}