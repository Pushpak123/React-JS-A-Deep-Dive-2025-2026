import {Link} from 'react-router-dom';
export const A = () =>{
    return(
        <>
        <h1>I am from A.js</h1> <br/>
        <Link to="/">Go to home</Link>&nbsp; 
        <Link to="/read">Go to read</Link>&nbsp; 
        <Link to="/update">Go to update</Link>&nbsp; 
        <Link to="/delete">Go to delete</Link>&nbsp; 
        <Link to="/readAll">Read All</Link>&nbsp; 
        <Link to="/goToA">Go To A</Link>&nbsp; 
        <Link to="/gotoB">Go To B</Link><br /> 
        </>
    )
}