import logo from './logo.svg';
import './App.css';
import { Child1 } from './components/Child1';
import Level1Child from './components/Level1Child';


function App() {
     // const names=['test','demo','John','Ram'];

     //json object
// const person={
//      firstName:'John',
//      age:38,
//      gender:'male'
// }

// sending the array to the json object

// const persons=[{
//      firstName:'John',
//      age:38,
//      gender:'male'

// },
// {
// firstName:'Ram',
// age:32,
// gender:'male'
// }

// ]

// Sending function itself as an input to the child and 
// child executing the same function (callback) 

const test = () =>{
     console.log('test');
}

 return (<> 
      <h1> 
      I am in the App beginning <br /> 
      {/* sending multiple parameter to child component */}
      {/* <Level1Child firstName="ramu" age="22"/>     */}

{/* sending the array to the child component */}
      {/* <Level1Child allNames={names}/> */}


      {/* sending the josn object to the child component */}
      {/* <Level1Child obj={person}/> */}

{/* // sending the array to the json object */}

{/* <Level1Child data={persons}/> */}

{/* sending function itself as an input to the child and child executing the same function (callback)  */}

<Level1Child f1={test}/>

      I am at the App end 
      </h1> 
     </>) 
} 
export default App;
