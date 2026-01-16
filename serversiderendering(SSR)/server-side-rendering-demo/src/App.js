import logo from './logo.svg';
import './App.css';
import {useEffect,useState} from 'react';

function App() {
   const [message, setMessage] = useState('Loading...'); 
   useEffect(()=>{
    fetch('api/v1/tests/t1') 
    .then((response) =>response.text)
    .then((data) =>{
      setMessage(data);
    }).catch(error =>{
      console.log("Failed to fetch data");
    })

   })
  return (
    <div className="App">
     <h1>React SSR with Spring Boot</h1> 
      <p>API Response: {message}</p> 
    </div>
  );
}

export default App;
