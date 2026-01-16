import {useState} from "react";
export const FileDemoMultipleFileUpload = () =>{
    const[result,setResume]=useState(null);
    const[profilePic,setProfilePic]=useState(null);
    function printData(){
        console.log(result,profilePic);
    }

    return(
        <>
        Resume:<input type='file' onChange={(e) =>setResume(e.target.files[0])}/><br/>

        ProfilePic:<input type='file' onChange={(e)=>setProfilePic(e.target.files[0])}/><br/>
        <button onClick={printData}>Print Data</button>
        
        </>
    )
}