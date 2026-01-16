export default function MultipleTimeConsumingSynchronousAsynchronousDemo(){
    const test = () =>{
        console.log(1);
        setTimeout(()=>{
            console.log("begin setTimeout")
            for(var i=1;i<9999999999;i++)
            {

            }
            console.log("end in settimeout");

        },0)
        console.log(2);
        console.log(3);
        console.log("before for loop synchronous operation");
        for(var i=1;i<9999999999;i++)
        {

        }
        console.log("after for loop synchronous operation");
        console.log(4);
        setTimeout(()=>{
            console.log("begin second timeout");
            for(var i=1;i<9999999999;i++)
            {

            }
            console.log("end in second timeout");
        },0)
        console.log(5);
        console.log("before for loop 2nd synchronous operation");
        for(var i=1;i<9999999999;i++)
        {

        }
        console.log("after for loop 2nd synchronous operation");
        console.log(6);

    }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}