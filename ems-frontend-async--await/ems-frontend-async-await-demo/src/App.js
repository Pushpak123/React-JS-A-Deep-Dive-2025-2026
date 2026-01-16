import logo from './logo.svg';
import './App.css';
import {Link} from 'react-router-dom';

function App() {
  return (
  <>
   <Link to="/create">Create</Link>&nbsp;&nbsp; 
     <Link to="/readAll">Read All</Link>&nbsp; &nbsp; 
  </>
  );
}

export default App;
