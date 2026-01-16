import{useState} from "react";
export const FormDemoCheckBoxWithChangeFunction = () =>{
    const[selectedSkills,setSelectedSkills] = useState([]);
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
        Skills:<input type='checkbox'
            value='java'
            onChange={handleSkills}/>java
            <input type='checkbox'
            value='react'
            onChange={handleSkills}/>react
            <input type='checkbox'
            value='angular'
            onChange={handleSkills}/>angular <br/>
            <button onClick={printData}>Print Skills</button>
        
        </>
    )
}