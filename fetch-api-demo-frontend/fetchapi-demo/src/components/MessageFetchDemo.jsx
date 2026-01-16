export default function MessageFetchDemo(){
    const callToAPI = () =>{
        fetch('http://localhost:8080/api/test/t3') 
        .then((response)=>response.json())
        .then((data) =>{
            console.log(data.message);
        }).catch((error) =>{
            console.log(error);
        })

    }
    return(
        <>
        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}