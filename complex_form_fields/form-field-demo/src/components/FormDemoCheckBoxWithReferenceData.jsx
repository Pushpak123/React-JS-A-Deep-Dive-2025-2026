import {useState} from "react";
export const FormDataCheckBoxWithReferenceData = () =>{
    const[selectedSkills,setSelectedSkills] = useState([]);
    const skills=['java','react','angular'];
   
    const handleSkills = (e) =>{
      const skill=e.target.value;
      if(selectedSkills.includes(skill)){
        setSelectedSkills(selectedSkills.filter(s=>s!==skill));
      }
      else{
        setSelectedSkills([...selectedSkills,skill]);
      }
    }
    function printData(){
        console.log(selectedSkills.join(','));
    }

    return(
        <>
        Skills:{skills.map(skill=>(<><input type='checkbox'
                    value={skill}
                    onChange={handleSkills}/>{skill}</>))} <br/>
            <button onClick={printData}>Print Skill</button>
        </>
    )
}