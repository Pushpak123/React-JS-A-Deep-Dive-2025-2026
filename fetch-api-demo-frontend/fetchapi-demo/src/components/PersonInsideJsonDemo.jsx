import {useState} from 'react';
export default function PersonInsideJsonDemo(){

    const [person,setPerson] = useState({});

    const callToAPI = () =>{
           fetch('http://localhost:8080/api/test/t8') 
           .then(response =>console.log(response))
           .then(data =>{
            console.log(data.person);
            setPerson(data.person);

           }).catch(error =>{
            console.log(error);
           })

    }
    return(
        <>
          <h1>First Name : {person.firstName}</h1> 
        <h1>Last Name : {person.lastName}</h1> 
        <h1>Age : {person.age}</h1> 
        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}