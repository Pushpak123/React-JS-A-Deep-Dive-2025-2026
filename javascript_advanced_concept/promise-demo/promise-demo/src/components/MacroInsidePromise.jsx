export default function MacroInsidePromise(){
   const test = () =>{
    console.log("start");
    const promise =new Promise((resolved,reject) =>{
        console.log("promise executor");
        setTimeout(()=>{
            console.log("Promise settimeout");
        },0)
        resolved("promsie resolved")
    })

    promise.then((value) =>{
        console.log("promsie values:"+value);
    })

    setTimeout(() => {
        console.log("settimeout");
    }, 0);

    console.log("end");
   }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}