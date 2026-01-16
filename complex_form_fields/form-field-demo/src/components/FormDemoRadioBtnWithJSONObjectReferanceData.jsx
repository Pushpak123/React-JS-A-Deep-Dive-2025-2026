import {useState} from "react";
export const FormDemoRadioBtnJSONObjectReferenceData = () =>{
    const[gender,setGender]=useState("");
    const genders=[{id:1,name:'male'},
                    {id:2,name:'female'},
                    {id:3,name:'others'}
    ]
    function printData()
    {
        console.log(gender);
    }

    return(
        <>
        Gender:{
            genders.map(gen=><><input type='radio'
                                name='gender'
                                value={gen.id}
                                onChange={(e)=>setGender(e.target.value)}/>{gen.name}
                </>)}<br/>
                <button onClick={printData}>Print Gender</button>
        
        </>
    )
}