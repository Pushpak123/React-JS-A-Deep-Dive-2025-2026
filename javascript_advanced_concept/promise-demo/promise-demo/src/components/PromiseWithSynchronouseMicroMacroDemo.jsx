export default function PromiseWithSynchronousMicroMacroDemo(){
  const test = () =>{
    console.log("start");
    const promise = new Promise((resolved,reject) =>{
        console.log("promise executer");
        resolved("promsie resolved");
    })

    //micro
    promise.then((value)=>{
        console.log("promise then:"+value);
    })

    //micro

    setTimeout(()=>{
        console.log("setTimeout");
    },0)

    console.log("end");
  }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}