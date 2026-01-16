import {useState} from 'react';
import axios from 'axios';
export default function Test11(){
    const [list,setList] = useState([]);
    const callToApi = () =>{
        axios.get('http://localhost:8080/api/v1/test/t11') 
        .then(response => response.data)
        .then(data =>{
            setList(data.persons)
        }).catch(error =>{
            console.log(error);
        })
    }
    return(
        <>
        {/* {list.map((item,index) =><h1>{Object.entries(item).map(([key,value]) =><>{key}:{value},</>)}</h1>)} */}
        {list.map((item,index) =><h1>{Object.entries(item).map(([key,value]) =><>{key}:{value},</>)}</h1>)}
         <button onClick={callToApi}>Get Data</button>  
        </>
    )
}