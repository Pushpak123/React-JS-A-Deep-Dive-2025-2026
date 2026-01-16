import {useState} from 'react';
export default function ListContainInsideJsonDemo(){
    const [values,setValues] = useState([]);

    const callToAPI = () =>{
        fetch('http://localhost:8080/api/test/t6') 
        .then(response =>response.json())
        .then(data =>{
            console.log(data.list);
             setValues(data.list);

    }).catch(error =>{
        console.log(error);
    })
}
    return(
        <>
        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}