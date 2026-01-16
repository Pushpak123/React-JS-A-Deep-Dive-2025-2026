import React from 'react';
import {useState} from 'react';

export const DemoComponentFilter = () =>{
    const[a2,setA2] = useState([10,15,20,25,30,35,40,45,50,55,60]);
    return(
        <>
     {a2.map((item,index) => <span key={index}>{item},</span>)} <br/>

     {a2.filter((item,index) => item>20)
     .map((item,index) => <span key={index}>{item},</span>)}<br/>

     {a2.filter((item,index) => item%10==0)
     .map((item,index) => <span key={index}>{item},</span>)}<br/>
        </>
    )

}