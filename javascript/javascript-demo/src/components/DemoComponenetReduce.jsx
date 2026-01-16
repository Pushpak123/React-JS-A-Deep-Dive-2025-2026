import {useState} from 'react';
export const DemoComponentReduce = () =>{
    const [a2,setA2] = useState([10,15,20,25,30,35,40,45,50,55,60]);


    return(
        <>
        {a2.map((item,index) =><span key={index}>{item},</span>)}<br/>
        sum :{a2.reduce((a,b) =>a+b,0)}<br/>
        Multiplication :{a2.reduce((a,b) =>a*b,1)}<br/>
        Max value :{a2.reduce((a,b)=>a>b?a:b)}<br/>
        Min value:{a2.reduce((a,b) =>a<b?a:b)}<br/>
        
        </>
    )
}