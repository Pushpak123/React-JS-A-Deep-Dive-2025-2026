import axios from "axios";
export default function Test1(){
    const callToAPI = () =>{
          axios.get('http://localhost:8080/api/v1/test/t1')
          .then(() => console.log("ok"))
          .catch(error => console.log(error)); 
    }
    return(
        <>
        <button onClick={callToAPI} type="button">Call To API</button>
        </>
    )
}