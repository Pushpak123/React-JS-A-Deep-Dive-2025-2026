import {useState} from "react";
export const FormDemoSelectBoxWithReference = () =>{
    const[selectedEducations,setSelectedEducations] = useState([]);
    const educations=['BE','ME','METCH','MBA'];
function printData()
{
    console.log(selectedEducations.join(','));
}
    return(
        <>
        Educations:<select multiple
                onChange={(e)=>setSelectedEducations([...e.target.selectedOptions].map(option=>option.value))}>
                    {educations.map((education)=><option value={education}>{education}</option>)}
                </select><br/>
                <button onClick={printData}>Print Education</button>
        </>
    )
}