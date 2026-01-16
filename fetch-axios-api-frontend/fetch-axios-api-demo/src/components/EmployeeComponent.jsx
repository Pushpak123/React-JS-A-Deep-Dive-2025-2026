import { useState } from "react";

export default function EmployeeComponent() {
  const [users] = useState([
    { name: "John", age: 18 },
    { name: "test", age: 20 },
    { name: "Alice", age: 22 },
    { name: "Charlie", age: 30 },
  ]);

  const [filteredUsers, setFilteredUsers] = useState([]);

//   const handleClick = () => {
//     const result = users.filter((u) => u.age > 18);
//     setFilteredUsers(result);
//   };
 const handleClick = () => {
    // copy users using spread operator
    const usersCopy = [...users];

    // filter age > 18
    const result = usersCopy.filter((u) => u.age > 18);

    setFilteredUsers([...result]); // spread again
  };
  return (
    <>
      <button onClick={handleClick}>Show Users Age &gt; 18</button>

      {filteredUsers.length > 0 && (
        <ul>
          {filteredUsers.map((item, index) => (
            <li key={index}>
              {item.name} - {item.age}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
