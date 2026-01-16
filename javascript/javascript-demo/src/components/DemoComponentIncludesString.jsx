import {useState} from "react";
export const DemoComponentIncludesString = () =>{
    const[array,setArray] = useState([101,104,344,541,225]);
    const[results,setResults]=useState([]);
    function handleFinalize()
    {
        setResults(array.filter((item) =>item.toString().includes("4")));
    }
    return(
        <>
        <h1>Array:{array.join(',')}</h1><br/>
        <h1>Results:{results.join(',')}</h1>
        <button onClick={handleFinalize}>Search</button>
        </>
    )
}