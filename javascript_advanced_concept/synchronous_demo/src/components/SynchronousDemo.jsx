export default function SynchronousDemo()
{
    const test = () =>{
        console.log(1);
        console.log("before loop");
        for(var i=1;i<999999999;i++)
        {       

         }
         console.log("after loop");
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