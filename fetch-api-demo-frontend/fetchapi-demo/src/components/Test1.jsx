export default function Test1(){
    const callToAPI = () =>{
           fetch('http://localhost:8080/api/test/t1') 
           .then((res) =>console.log(res))
           .catch((error) =>{
            console.log(error);
           })
    }
    return(
        <>
        <button onClick={callToAPI}>Call TO API</button>
        </>
    )
}