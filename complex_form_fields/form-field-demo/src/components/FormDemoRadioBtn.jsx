import {useState} from "react";
export const FormDemoRadioBtn = () =>{
    const[gender,setGender] = useState("");

    function printData()
    {
        console.log(gender);
    }

    return(
        <>
        Gender:<input 
                    type='radio'
                    name='gender'
                    value='male'
                    onChange={(e)=>setGender(e.target.value)}/>male
             <input 
                    type='radio'
                    name='gender'
                    value='female'
                    onChange={(e)=>setGender(e.target.value)}/>female <br/>
            <button onClick={printData}>Print Gender</button>


        </>
    )
}