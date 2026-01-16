import{useState,useRef} from 'react';
export const LoginComponent = () =>{
    const[username,setUsername] = useState('');
    const[password,setPassword] = useState('');
    const[errors,setErrors] = useState({});

    const usernameRef=useRef(null);
    const passwordRef =useRef(null);

    function validateAndSubmit()
    {
        let localErrors={};
        if(username==="")
        {
            localErrors={...localErrors,usernameError:'please enter username'};
        }
        else
        {
            localErrors={...localErrors,usernameError:''};
        }
        if(password==="")
        {
            localErrors={...localErrors,passwordError:'please enter password'};
        }
        else{
            localErrors={...localErrors,passwordError:''};
        }
        setErrors(localErrors);
        if(username==="")
        {
            usernameRef.current.focus();
        }
        else if(password==="")
        {
            passwordRef.current.focus();
        }
        if(!localErrors.usernameError && !localErrors.passwordError)
        {
            alert("form submitted successfully");
        }
    }

    return(
        <>
        UserName:<input type='text' value={username} onChange={(e)=>setUsername(e.target.value)}
        ref={usernameRef}/>
        {errors.usernameError && <span style={{color:'red'}}>{errors.usernameError}</span>}<br/>
        Password:<input type='password' value={password} onChange={(e)=>setPassword(e.target.value)}
        ref={passwordRef}/>
        {errors.passwordError && <span style={{color:'red'}}>{errors.passwordError}</span>}<br/>
        <button onClick={validateAndSubmit}>Submit</button>
        </>
    )
}