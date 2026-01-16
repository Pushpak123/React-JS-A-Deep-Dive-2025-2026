import {useState} from "react";
export const DemoComponentJSONObject = () =>{
    const [person,setPerson]=useState({
        name:"John",
        age:38,
        gender:"Male"
    })
    return(
        <>
        Name:{person.name}<br/>
        Age:{person.age}<br/>
        Gender:{person.gender}<br/>
        </>
    )

}