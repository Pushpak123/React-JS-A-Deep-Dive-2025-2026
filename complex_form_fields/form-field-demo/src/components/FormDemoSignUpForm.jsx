import{useState} from 'react';
export const FormDemoSignUpForm = () =>{
    const[firstName,setFirstName] = useState('');
    const[lastName,setLastName] = useState('');
    const[age,setAge] = useState(0);
    const[email,setEmail] = useState('');
    const[gender,setGender] = useState('');
    const[education,setEducation] = useState('');
    const[address,setAddress] = useState('');
    const[skills,setSkills] = useState('');
    const[profilePic,setProfilePic] = useState('');

    //reference data

    const genders=['male','female','other'];
    const educations=['BE','BETECH','METECH','ME','MBA'];
    const skillsList=['java','react','angular'];

    function printData()
    {
    const person = {firstName, lastName, age, email,  
    gender, education, address, skills, profilePic}; 
    console.log(person); 
    }
    const handleSkillS = (e) =>
    {
        const skill=e.target.value;
        if(e.target.checked){
            setSkills(...skills,skill);
        }else{
            setSkills(skills.filter(s=>s!==skill));
        }

    }


    return(
        <>
        First Name:<input type='text' value={firstName} onChange={(e)=>setFirstName(e.target.value)}/><br/>
        Last Name:<input type='text' value={lastName} onChange={(e)=>setLastName(e.target.value)}/><br/>
        Age:<input type='number' value={age} onChange={(e)=>setAge(e.target.value)}/><br/>
        Email:<input type='email' value={email} onChange={(e)=>setEmail(e.target.value)}/><br/>
        Gender:{genders.map(gen=>(<><input type='radio'
                                        value={gen}
                                        name="gender"
                                        onChange={(e)=>setGender(e.target.value)}/>{gen}</>))}<br/>

        Education:<select value={education}
        onChange={(e)=>setEducation(e.target.value)}>
            {educations.map(edu =>(<option value={edu}>{edu}</option>))}
        </select><br/>

        Address:<textarea value={address} onChange={(e)=>setAddress(e.target.value)}/><br/>

        Skills:{skillsList.map(skill=>(<><input type='checkbox' value={skill} onChange={handleSkillS}/>{skill}</>))}<br/>

        Profile Pic:<input type='file' onChange={(e)=>setProfilePic(e.target.values)}/><br/>
        <button onClick={printData}>Print Data</button>
        </>
    )
}