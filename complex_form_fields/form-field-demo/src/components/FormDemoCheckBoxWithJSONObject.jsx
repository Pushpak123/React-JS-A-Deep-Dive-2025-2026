import {useState} from "react";
export const FormDemoCheckBoxWithJSONObject = () =>{
    const[selectedSkills,setSelectedSkills] = useState([]);
    const skills = [{id:1,name:'java'},
                    {id:2,name:'react'},
                    {id:3,name:'angular'}
    ]
    const handleSkills = (e) =>{
        const skill=e.target.value;
        if(selectedSkills.includes(skill)){
            setSelectedSkills(selectedSkills.filter(s=>s!==skill));
        }
        else
        {
            setSelectedSkills([...selectedSkills,skill]);
        }
    }
    function printData()
    {
        console.log(selectedSkills.join(','));
    }
    
    return(
        <>
        Skills:{skills.map(skill=>(<><input type='checkbox'
                    value={skill.id}
                    onChange={handleSkills}/>{skill.name}</>))} <br/>
                <button onClick={printData}>Print skills</button>
        
        </>
    )
}