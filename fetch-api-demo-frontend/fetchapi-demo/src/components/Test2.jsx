export default function Test2(){
    const callToAPI = () =>{
        fetch('http://localhost:8080/api/test/t2') 
        .then((res) =>console.log(res))
        .catch((error) =>{
            console.log(error);
        })
      
    }
    return(
        <>
        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}