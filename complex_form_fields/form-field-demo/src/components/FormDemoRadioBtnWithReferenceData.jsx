import {useState}from "react";
export const FormDemoRadioBtnWithReferenceData = () =>{
    const[gender,setGender] = useState("");
    const genders=['male','female','others'];
function printData()
{
    console.log(gender);
}
    return(
        <>
        Genders:{genders.map(gen =><>
                                <input type='radio'
                                name='gender'
                                value={gen}
                  onChange={(e) => setGender(e.target.value)} />{gen} </>)} <br /> 
                    <button onClick={printData}>Print Gender</button>
        </>
    )
}