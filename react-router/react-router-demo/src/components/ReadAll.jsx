import {Link,useNavigate} from 'react-router-dom';
export const ReadAll = () =>{
    const navigate=useNavigate();
    function gotoDelete()
    {
        navigate('/delete');
    }
    return(
        <>
        <h1>I am in the ReadAll</h1>
        <button onClick={gotoDelete}>Delete</button>
        </>
    )
//     return(
//         <>
//         <h1>I am in ReadAll</h1><br/>
//               <Link to="/">Go to home</Link>&nbsp; 
//         <Link to="/read">Go to read</Link>&nbsp; 
//         <Link to="/update">Go to update</Link>&nbsp; 
//         <Link to="/delete">Go to delete</Link>&nbsp; 
//         <Link to="/readAll">Read All</Link>&nbsp; 
//         <Link to="/goToA">Go To A</Link>&nbsp; 
//         <Link to="/gotoB">Go To B</Link><br /> 
//         </>
//     )


}