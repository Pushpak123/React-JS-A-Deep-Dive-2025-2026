import {useState} from "react";
export const DemoComponentIncludes = () =>{
    const [array, setArray] = useState(["hello", "world", "react", "js", "css", "btm", "test", "abc"]); 
    const [results,setResults] = useState([]);
    function handleFinalize(){
      setResults(array.filter((item) =>item.includes("c")));
    }
    return(
        <>
        <h1>Array:{array.join(',')}</h1><br/>
        <h1>Results:{results.join(',')}</h1><br/>
        <button onClick={handleFinalize}>Search</button>
        </>
    )
}