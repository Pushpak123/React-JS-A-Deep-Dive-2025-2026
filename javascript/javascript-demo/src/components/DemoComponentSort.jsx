import {useState} from "react";
export const DemoComponentSort = () =>{
    const[array,setArray] = useState([55,60,10,15,20,25,40,30,35,50]);
    function handleFinalize(){
        // setArray([array.sort((a,b)=>a-b)]); //ascending order
        setArray([array.sort((a,b)=>b-a)]); //descending order
    }
    return(
        <>
        <h1>Array : {array.join(',')}</h1><br/>
        <button onClick={handleFinalize}>Finalize</button>
        </>
    )
}