import logo from './logo.svg';
import './App.css';
import {useState} from 'react';
function App() {

  var i=1;

  const [j,setJ] = useState(1);
  const changeValues = () =>
  {
   i=i+1;
   setJ(j+1);
  }


  return (
<>
    i value: {i}<br/>
    j: {j}<br/>
    <button onClick={changeValues}>Change Value</button>
  </>
  );
}

export default App;
