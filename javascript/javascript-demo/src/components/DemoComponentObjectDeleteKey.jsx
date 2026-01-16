import{useState} from "react";
export const DemoComponentObjectDeleteKey = () =>{
    const[person,setPerson] = useState({
        name:"John",
        age:38,
        gender:"Male"
    })
    const changeData =()=>
    {
   const person2={...person};
   delete person2.age;
   setPerson(person2)
    }
    return(
        <>
        {Object.entries(person).map((entry)=><span key={entry}>{entry},</span>)}<br/>
        <button onClick={changeData}>ChangeData</button>
        </>
    )
}