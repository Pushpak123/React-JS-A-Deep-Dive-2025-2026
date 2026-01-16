import {useState} from "react";
export const FormDemoFileUpload = () =>{
    const[file,setFile]=useState(null);
    function printData()
    {
        console.log(file);
    }

    return(
        <>
        File:<input type='file' onChange={(e)=>setFile(e.target.files[0])}/><br/>
        <button onClick={printData}>click</button>
        
        </>
    )
}