import{useState} from "react";
export const FormDemoMultipleFileUploadKeyword = () =>{
    const[javaFiles,setJavaFiles]=useState(null);
    const[allPics,setAllPics]=useState(null);
    function printData()
    {
        console.log(javaFiles,allPics);
    }

    return(
        <>
        Select Java Files:<input type='file' multiple onChange={(e)=>setJavaFiles(e.target.files)}/><br/>
        Select All Picture:<input type='file' multiple onChange={(e)=>setAllPics(e.target.files)}/><br/>
        <button onClick={printData}>Print Data</button>

        </>
    )
}