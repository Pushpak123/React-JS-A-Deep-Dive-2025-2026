import axios from 'axios';
export default function Test2(){
    const callToAPI = () =>{
        axios.get('http://localhost:8080/api/v1/test/t2') 
        .then(response => console.log(response))
        .catch(error => console.log(error));

    }
    return(
        <>
        <button onClick={callToAPI}>Call to API</button> 
        </>
    )
}