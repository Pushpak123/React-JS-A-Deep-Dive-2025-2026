import {useState} from "react";
export const DemoComponentJSONStringify = () =>{
    const[person,setPerson] = useState({

        name:"John",
        age:38,
        gender:"Male"
    })
    const str=JSON.stringify(person);
    return(
        <>
        {str}
        </>
    )
}