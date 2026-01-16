import {useState} from "react";
export const DemoComponentJSONParse = () =>{
    const [person,setPerson] = useState({
        name:"John",
        age:38,
        gender:"Male"
    })
    const str=JSON.stringify(person);
    const person1=JSON.parse(str)
    return(
        <>
        Name:{person1.name}<br/>
        Age:{person1.age}<br/>
        Gender:{person1.gender}<br/>
        </>
    )
}