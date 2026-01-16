import {useState} from "react";
export const FormDemoMultiSelectJSONObjectReference = () =>{
    const[selectedEducations,setSelectedEducations] = useState([]);
    const educations=[{id:1,name:'BE'},
                        {id:2,name:'ME'},
                        {id:3,name:'BTECH'},
                        {id:4,name:'MBA'}
    ]
    function printData()
    {
        console.log(selectedEducations.join(','));
    }

    return(
        <>
        Educations:<select multiple
                    onChange={(e)=>setSelectedEducations([...e.target.selectedOptions].map(option=>option.value))}>
                        {educations.map((education) =><option value={education.id}>{education.name}</option>)}
                    </select><br/>
                    <button onClick={printData}>Print Education</button>
        </>
    )
}