import logo from './logo.svg';
import './App.css';

function App() {
  // const test1 = () =>{
  //   alert("test1");
  // }
  // const test2 = (e) =>{
  //   e.stopPropagation();
  //   alert("test2");

  // }
 const test1 = () =>{
    console.log("test1");
    alert("i am from test1");
    console.log(test2());
  }
  const test2 = () =>
  {
    console.log("test2");
    alert("i am from test2");
    test3();
    console.log("------");
    test3(2000);
    console.log("------");
    test3(2000,30000);
    console.log("--------");
    test3(2000,3000,4000);
    return 1000;
  }
  const test3 = (a1,arg2,p1) =>
  {
    console.log("test3");
    alert("i am from test3");
    console.log(a1,arg2,p1);
    return 10000;

  }
  return (
    // <div onClick={test1}>
    //   <h1 onClick={test2}>React App</h1>
    // </div>

    <button onClick={test1}>Click me</button>
   
  );
}

export default App;
