import {useState} from "react";
export const DemoComponentObjectValues = () =>{
    const [person,setPerson]=useState({
        name:"John",
        age:38,
        gender:"Male"
    })
   const allValues=Object.values(person);
    return(
        <>
        {allValues.join(',')}<br/>
        {allValues.map((v) =><span key={v}>{v}</span>)}<br/>
        
        </>
    )
}