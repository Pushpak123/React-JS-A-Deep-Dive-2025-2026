export default function TimeConsumingSynchrnousAsynchronousDemo(){
    const test = () =>{
        console.log(1);
        setTimeout(()=>{
            console.log("begin in setTimeout");
            for(var i=1;i<99999;i++){

            }
            console.log("end in setTimeout");
        },0)
        console.log(2);
        console.log(3);
        console.log("before forloop synchronous operation ");
        for(var i=1;i<99999;i++){

        }
        console.log("after forloop synchronous operation");
        console.log(4);
        console.log(5);
    }

    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}