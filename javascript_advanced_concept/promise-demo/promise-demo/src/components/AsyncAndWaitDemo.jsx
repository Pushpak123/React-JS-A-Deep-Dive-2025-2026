export default function AsyncAndWaitDemo(){
   const test = async() =>{
    console.log("start");
    const p1 = new Promise((resolved) =>{
        console.log("p1 executor");
        setTimeout(() => {
            
            console.log("p1 settimeout");
            resolved("p1 done");
        },0);
    });
    cosnt p2 = new Promise((resolved) =>{
            console.log("p2 executor");
            setTimeout(() => {
                
                console.log("p2 setTimeout");
                resolved("p2 done");
            },0);
        });

        const p3 = new Promise((resolved) =>{
            console.log("p3 executor");
            setTimeout(() => {
                console.log("p3 settimeout");
                resolved("p3 done");
                
            }, 0);
        });

        await p1.then((res) =>{
            console.log("p1 then:"+res);
        });
        console.log("middle");
        p2.then((res) =>{
            console.log("p2 then:"+res);
        });
        console.log("end");
        p3.then((res) =>{
            console.log("p3 then:"+res);
        });
   }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}