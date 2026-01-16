import logo from './logo.svg';
import './App.css';
import f3, { f1, f2, v1 } from './components/Hello';

function App() {
  const test1 = () =>{
    f2();
    f1();
    console.log(v1);
    f3();
  }
  return (
   <button onClick={test1}>Test1</button>
  );
}

export default App;
