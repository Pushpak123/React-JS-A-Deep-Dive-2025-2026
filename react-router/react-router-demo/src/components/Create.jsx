import{Link} from 'react-router-dom';
export const Create = () =>{
    return(
        <>
        <h1>I am in Create</h1><br/>
        <Link to="/">Go to home</Link>&nbsp; 
        {/* <Link to="/read">Go to read</Link>&nbsp;  */}
          <Link to="/read/6">read</Link>&nbsp; 
        <Link to="/update/hello/software">Go to update</Link>&nbsp; 
        <Link to="/delete">Go to delete</Link>&nbsp; 
        <Link to="/readAll">Read All</Link>&nbsp; 
        <Link to="/goToA">Go To A</Link>&nbsp; 
        <Link to="/gotoB">Go To B</Link><br /> 
        </>
    )
}