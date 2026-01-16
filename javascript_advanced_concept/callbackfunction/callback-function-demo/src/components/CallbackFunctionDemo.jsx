export default function CallbackFunctionDemo(){
    const test1 = () =>{
        console.log("test1");
    }
    const test2 = (f1) =>{
        console.log("test2 begin");
        f1();
        console.log("test2 middle");
        f1();
        console.log("test2 end");

    }

    const test3 = () =>{
        test2(test1);
    }
    return(
        <>
        <button onClick={test3}>Test</button>
        </>
    )
}