export default function ArrayFetchAPIDemo(){
    const callToAPI = () =>{
         fetch('http://localhost:8080/api/test/t4') 
         .then((response) =>console.log(response))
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