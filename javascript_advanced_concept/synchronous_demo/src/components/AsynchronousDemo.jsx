export default function AsynchronousDemo(){
    const test = () =>{
        console.log(1);
        setTimeout(()=>{
            console.log("Inside settimeout")
        },10000)
        console.log(2);
        console.log(3);
        console.log(4);
        console.log(5);
    }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}