import logo from './logo.svg';
import './App.css';

function App() {
  // arrays
  // const array1=[10,20,30];
  // const array2=[1.0,2.0,3.0];
  // const array3=["abc",'abc',"hello"];
  // const array4=["abc",10,'abc',"hello",400,true];

  //json

  // const student={
  //   "firstName":"test",
  //   "age":38,
  //   "marks":[10,20,30]

  // };
  // const product={
  //   "name":"laptop",
  //   "price":40000
  // }




 const students = [
    {
      firstName: "Test",
      age: 38,
      marks: [10, 20, 30]
    },
    {
      firstName: "John",
      age: 37,
      marks: [20, 30, 40]
    }
  ];

 return (
    <>
   
   {/* Array1:{array1}<br/>
    Array2:{array2}<br/>
     Array3:{array3}<br/>
      Array4:{array4}<br/>
      <hr/>
      Array1:{array1.join(',')}<br/>
      Array2:{array2.join(',')}<br/>
      Array3:{array3.join(',')}<br/>
      Array4:{array4.join(',')}<br/>
      <hr/>
       <hr/>
      Array1:{array1.join('-')}<br/>
      Array2:{array2.join('-')}<br/>
      Array3:{array3.join('-')}<br/>
      Array4:{array4.join('-')}<br/>
      <hr/> */}



      {/* <h1>
        Student:<br/>
        First Name:{student.firstName}<br/>
        age:{student.age}<br/>
        marks:{student.marks}
        
      </h1>
      <hr/>
      <h1>
        Product:<br/>
        Name:{product.name}<br/>
        price:{product.price}
      </h1>
      <hr/> */}

     

 
      {students.map(student => (
        <div>
          <h1>Student Details</h1>
          <h2>First Name: {student.firstName}</h2>
          <h2>Age: {student.age}</h2>
          <h2>Marks: {student.marks.join(',')}</h2>
          <hr />
        </div>
      ))}
    </>
  );
}

export default App;
