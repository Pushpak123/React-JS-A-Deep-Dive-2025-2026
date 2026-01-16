import './App.css';
import React, { useState, useEffect } from 'react';

function App() {
  const [persons, setPersons] = useState([]);

  useEffect(() => {
    fetch('Person.json')
      .then(res => res.json()) // ✅ added parentheses to call json()
      .then(data => setPersons(data)) // ✅ use 'data', not 'res.data'
      .catch(error => {
        console.log(error);
      });
  }, []);

  return (
    <>
      {persons.map((person, index) => (
        <h1 key={index}>
          Name: {person.name}, Age: {person.age}
        </h1>
      ))}
    </>
  );
}

export default App;
