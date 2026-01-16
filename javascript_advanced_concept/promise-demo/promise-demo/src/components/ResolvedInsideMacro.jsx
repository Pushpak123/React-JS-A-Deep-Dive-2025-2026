export default function ResolvedInsideMacro(){
    const test = () =>{
        console.log("start")
      const p1 = new Promise((resolved) =>{
        console.log("p1 executor");
        setTimeout(()=>{
            console.log("p1 setTimeout");
            resolved("p1 done");
        },0)
      });
      const p2 = new Promise((resolved) =>{
        console.log("p2 executor");
        setTimeout(() => {
            console.log("p2 settimeout");
            resolved("p2 done");
        }, 0);
      });
      p1.then((res)=>{
        console.log("p1 then:"+res);
      });
      p2.then((res)=>{
        console.log("p2 then:"+res);
      })
        console.log("end");



    }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}