import {useState} from 'react';
export const Counter = () =>{
    const [counter,setCounter] = useState(0);
    const [inputChange,setInputChange] = useState('');
    return(
     <div>
        <h1 data-testid='cnt'>{counter}</h1>
         <button data-testid='btn' onClick={()=>setCounter(counter+1)}>Increment</button>

<hr/>
<input type='text' data-testid='input' defaultValue='10'
onChange={(e) =>setInputChange(e.target.value)}/>
     </div>
    )
}