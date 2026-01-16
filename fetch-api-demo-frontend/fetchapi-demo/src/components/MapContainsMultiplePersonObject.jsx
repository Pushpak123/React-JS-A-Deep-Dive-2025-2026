import {useState} from 'react';
import PersonChild from './PersonChild';
export default function MapContainsMultiplePersonObject(){
    const [persons,setPersons] = useState({});
    const callToAPI = () =>{
         fetch('http://localhost:8080/api/test/t10') 
         .then(res =>res.json())
         .then(data =>{
            setPersons(data.members);
         }).catch(error =>{
            console.log(error);
         });

    }
    return(
        <>
               {Object.entries(persons).map(([key, value]) =><> 
        {key}: <PersonChild person = {value}/></>) }
        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}