export default function PersonChild({person}) { 
    return (<> 
        <h1>First Name : {person.firstName}</h1> 
        <h1>Last Name : {person.lastName}</h1> 
        <h1>Age : {person.age}</h1> 
        <hr /> 
    </>) 
} 