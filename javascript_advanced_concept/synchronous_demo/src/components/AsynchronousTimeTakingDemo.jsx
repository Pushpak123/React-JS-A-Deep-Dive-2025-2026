export default function AsynchronousTimeTakingDemo()
{
    const test = () =>{
        console.log(1);
        setTimeout(()=>{
            console.log("begin in settime out");
            for(var i=1;i<9999999;i++)
            {

            }
            console.log("end in settime out");
        },0)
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