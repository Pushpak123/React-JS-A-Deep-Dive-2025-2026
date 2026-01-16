import logo from './logo.svg';
import './App.css';
import {useState,useEffect} from 'react';

function App() {
  var i=1;
  const[j,setJ]=useState(1);

  // useEffect using without argument 
  // useEffect(() =>{
  //   setJ(200);
  // })

// useEffect using second argument as array 

useEffect(()=>{
  setJ(200);
},[])

const changeValues = () =>{
  setJ(j+1);
} 

  return (
    <>
    j: {j} <br/>
    <button onClick={changeValues}>Change Value</button>
    </>
  );
}

export default App;
