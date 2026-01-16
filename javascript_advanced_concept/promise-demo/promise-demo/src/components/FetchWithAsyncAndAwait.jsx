export default function FetchWithAsyncAndAwait(){
    const test = async() =>{
        console.log(1);
         await fetch('https://jsonplaceholder.typicode.com/posts')    
         .then((res) =>{
            console.log(res);
         })
         .catch(error =>{
            console.log(error);
         });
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