import{useState,useRef} from 'react';
export const SignUpFormComponent = () =>{
    const[firstName,setFirstName] = useState('');
    const[username,setUsername] = useState('');
    const[password,setPassword]=useState('');
    const[gender,setGender] = useState('');
    const[email,setEmail] = useState('');
    const[education,setEducation]= useState('');
    const[selectedSkills,setSelectedSkills] = useState([]);
    const[errors,setErrors]= useState({});
    const[resume,setResume]=useState('');

    const firstNameRef=useRef();
    const usernameRef=useRef();
    const passwordRef=useRef();
    const genderRef=useRef();
    const emailRef=useRef();
    const educationRef=useRef();
    const skillsRef=useRef();
    const resumeRef=useRef();

    //refernce data
    const genders=['male','female','other'];
    const educations=['BE','ME','BTECH','MTECH','MBA'];
    const skills=['java','react','angular'];

    function validateAndSubmit(){
        let localErrors={};
        if(firstName==='')
        {
            localErrors={...localErrors,firstNameError:'first name is required'};

        }
        else{
            localErrors={...localErrors,firstNameError:''};
        }

        if(username==='')
        {
            localErrors={...localErrors,usernameError:'username is required'};
        }
        else{
            localErrors={...localErrors,usernameError:''};
        }
        if(password==='')
        {
            localErrors={...localErrors,passwordError:'password is required'};
        }
        else{
            localErrors={...localErrors,passwordError:''};
        }
        if(gender==='')
        {
            localErrors={...localErrors,genderError:'SELECT Gender'};
        }
        else{
            localErrors={...localErrors,genderError:''};
        }
         if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ 
            localErrors={...localErrors,emailError:'enter valid email'};
    }
    else{
        localErrors={...localErrors,emailError:''};
    }
  
    if(education=='')
    {
        localErrors={...localErrors,educationError:'select Education'}
    }
    else{
        localErrors={...localErrors,educationError:''};
    }
     if(selectedSkills.length === 0)

    {
        localErrors={...localErrors,skillsError:'select atleast one skills'};
    }
    else{
        localErrors={...localErrors,skillsError:''};
    }
    if(resume==='')
    {
        localErrors={...localErrors,resumeError:'select resume'};
    }
    else{
        localErrors={...localErrors,resumeError:''};
    }
    setErrors(localErrors);
  if(firstName === ""){ 
      firstNameRef.current.focus(); 
    } 
    else if(username === ""){ 
      usernameRef.current.focus(); 
    } 
    else if(password === ""){ 
      passwordRef.current.focus(); 
    } 
    else if(gender === ""){ 
      genderRef.current.focus(); 
    } 
    else if(email === "")
    {
        emailRef.current.focus(); 
    }
    else if(education === ""){ 
      educationRef.current.focus(); 
    } 
    else if(selectedSkills.length === 0){ 
      skillsRef.current.focus(); 
    } 
    else if(resume === "")
    {
        resumeRef.current.focus(); 
    }
    if(!localErrors.firstNameError && !localErrors.usernameError && !localErrors.passwordError
        && !localErrors.genderError && !localErrors.emailError && !localErrors.skillsError
        && !localErrors.educationError && !localErrors.resumeError 
){ 
      //submit the form 
      alert("Form Submitted Successfully"); 
    } 
  } 

    return(
        <>
        FirstName:<input type='text' value={firstName} onChange={(e)=>setFirstName(e.target.value)}
        ref={firstNameRef}/>
        {errors.firstNameError && <span style={{color:'red'}}>{errors.firstNameError}</span>}<br/>

        UserName:<input type='text' value={username} onChange={(e)=>setUsername(e.target.value)}
        ref={usernameRef}/>
        {errors.usernameError && <span style={{color:'red'}}>{errors.usernameError}</span>}<br/>

        Password:<input type='password' value={password} onChange={(e)=>setPassword(e.target.value)}
        ref={passwordRef}  />
        {errors.passwordError && <span style={{color:'red'}}>{errors.passwordError}</span>}<br/>

        Email:<input type='email' value={email} onChange={(e)=>setEmail(e.target.value)}
        ref={emailRef}/>
        {errors.emailError && <span style={{color:'red'}}>{errors.emailError}</span>}<br/>

        Gender:{genders.map(gen=>(<><input type='radio' value={gen} name="gender" ref={genderRef}
        onChange={(e)=>setGender(e.target.value)}/>{gen}</>))}
        {errors.genderError && <span style={{color:'red'}}>{errors.genderError}</span>} <br/>

        Education:<select value={education} onChange={(e)=>setEducation(e.target.value)}
        ref={educationRef} >
        <option value="">Select</option>
        {educations.map(edu=>(<option value={edu}>{edu}</option>))}
        </select>
        {errors.educationError && <span style={{color:'red'}}>{errors.educationError}</span>}<br/>

        Skills:{skills.map(skill=>(<><input type='checkbox' id={skill} value={skill}
        ref={skillsRef} onChange={(e)=>{
            if(e.target.checked){
                setSelectedSkills([...selectedSkills, e.target.value])

            }else{
                setSelectedSkills(selectedSkills.filter(s=>s!==e.target.value));
            }
                                    }}/>{skill} &nbsp;&nbsp;</> 
                                  ))}  
        {errors.skillsError && <span style={{color:'red'}}>{errors.skillsError}</span>}<br/>

        Resume:<input type='file' ref={resumeRef} value={resume}
       multiple onChange={(e)=>setResume(e.target.value)}/>
        {errors.resumeError && <span style={{color:'red'}}>{errors.resumeError}</span>}<br/>

        <button onClick={validateAndSubmit}>Submit</button>


        </>
    )
}