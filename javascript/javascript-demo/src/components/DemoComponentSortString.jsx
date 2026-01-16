import {useState} from "react";
export const DemoComponentSortString = () =>{
    const[array,setArray] = useState(["z","b","a","c","d"]);
    function handleFinalize(){

        // setArray([array.sort((a,b)=>b.localeCompare(a))]); //descending order
        setArray([array.sort((a,b)=>a.localeCompare(b))]); //ascending order
    }
    return(
        <>
        <h1>Array :{array.join(',')}</h1>
        <button onClick={handleFinalize}>Finalize</button>
        </>
    )
}