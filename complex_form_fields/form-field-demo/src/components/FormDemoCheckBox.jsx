import {useState} from "react";
export const FormDemoCheckBox = () =>{
    const[selectedSkills,setSelectedSkills] = useState([]);
    function printData()
    {
        console.log(selectedSkills.join(','));
    }

    return(
        <>
        Skills:<input type='checkbox'
               value='java'
               onChange={(e)=>setSelectedSkills(e.target.checked?[...selectedSkills,e.target.value]
                :selectedSkills.filter(skill=>skill!==e.target.value))}/>java

            <input type='checkbox'
            value='react'
            onChange={(e)=>setSelectedSkills(e.target.checked?[...selectedSkills,e.target.value]
                :selectedSkills.filter(skill=>skill!==e.target.value))}/>react

                <input type='checkbox'
                value='angular'
                onChange={(e)=>setSelectedSkills(e.target.checked?[...selectedSkills,e.target.value]
                    :selectedSkills.filter(skill=>skill!==e.target.value))}/>angular <br/>
               
                <button onClick={printData}>Print Data</button>
                    



        </>
    )
}