import {useState} from 'react';
export default function ArrayInsideJsonDemo(){
    const [message,setMessage] = useState([]);
    const callToAPI = () =>{
         fetch('http://localhost:8080/api/test/t5') 
         .then(response =>response.json())
         .then(data =>{
            console.log(data.names);
            setMessage(data.names);
         }).catch(error =>{
            console.log(error);

         })

    }
    return(
        <>
        <h1>{message.join(',')}</h1>
        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}