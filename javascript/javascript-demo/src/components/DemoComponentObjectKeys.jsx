import {useState} from "react";
export const DemoComponentObjectKeys = () =>{
    const [person,setPerson] = useState({
        name:"John",
        age:38,
        gender:"Male"
    })

    const allKeys=Object.keys(person);
    return(
        <>
       {allKeys.join(',')}<br/>
       {allKeys.map((key) =><span key={key}>{key},</span>)}<br/>
       {allKeys.map((key) =><span key={key}>{key}:{person[key]},</span>)}<br/>
        
        </>
    )
}