import {useSelector,useDispatch} from 'react-redux';
import { deletePerson } from './personSlice';
import {useParams,useNavigate} from 'react-router-dom';
export default function Delete()
{
    const {id} =useParams();
    const person = useSelector((state) =>state.persons.find((p) =>p.id === id));
    const dispatch = useDispatch();
    const navigate = useNavigate();
     if (!person) { 
    return <div>Person not found</div>; 
  } 
  const handleDelete = () =>{
    if(window.confirm('Are you want to delete this person?'))
    {
        dispatch(deletePerson(id));
        navigate('/readAll');
    }
  };
  const handleCancel = () =>{
    navigate('/readAll');
  }
  
    return(
       <div> 
      <h2>Are you sure you want to delete this person?</h2> 
      <p><b>First Name:</b> {person.firstName}</p> 
      <p><b>Last Name:</b> {person.lastName}</p> 
      <p><b>Age:</b> {person.age}</p> 
      <button onClick={handleDelete}>Yes, Delete</button> 
      <button onClick={handleCancel}>Cancel</button> 
    </div> 
    )
}