export default function MultipleAsynchronousDemo(){
    const test = () =>{
        console.log(1);
        setInterval(()=>{
            console.log("inside settimeout");
        },1000)
        console.log(2);
        console.log(3);
        console.log(4);

        setTimeout(()=>{
            console.log("inside second settimeout")
        },2000)
        console.log(5);
    }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}