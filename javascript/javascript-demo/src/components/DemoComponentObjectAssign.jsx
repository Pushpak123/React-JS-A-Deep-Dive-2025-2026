import {useState} from "react";
export const DemoComponentObjectAssign = () =>{
    const[person,setPerson] = useState({
        name:"John",
        age:38,
        gender:"Male"
    })
    const[person2,setPerson2]=useState({
        weight:75.00,
        height:5.7
    })


    const person3=Object.assign(person,person2);
    return(
        <>
       {Object.entries(person).map((entry)=><span key={entry}>{entry},</span>)}<br/>
       {Object.entries(person2).map((entry) =><span key={entry}>{entry},</span>)}<br/>
       {Object.entries(person3).map((entry)=><span key={entry}>{entry},</span>)}<br/>
        </>
    )
}