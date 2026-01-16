export default function PromiseWithError(){
    const w1 = (resolved,reject) =>{
        return resolved(1000);
    }
    const test = () =>{
        const p1 = new Promise(w1);
        p1.then((res) =>console.log(res))
        .catch(error =>{
            console.log(error);
        })
    }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}