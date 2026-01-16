import{useState}from "react";
export const DemoComponentSpreadOperator = () =>{
    const[person,setPerson]=useState({
        name:"John",
        age:38,
        gender:"Male"
    })
function addData(){

    const person2={...person,weight:75,height:5.7};
    setPerson(person2);
}
    return(
        <>
        {Object.entries(person).map((entry)=><span key={entry}>{entry},</span>)}<br/>

      <button onClick={addData}>Add Data</button>
        </>
    )
}