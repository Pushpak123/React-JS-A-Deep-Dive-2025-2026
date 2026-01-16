export default function PromiseDemo(){
  const w1 = (resolved) =>{
    return resolved(1000);
  }
  const test =() =>{
    const p1=new Promise(w1);
    p1.then((res) =>console.log(res));
  }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}