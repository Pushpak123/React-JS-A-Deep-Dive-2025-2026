import {useState} from 'react';
export default function ListContainsMultipleHashMap(){
    const [list,setList] = useState([]);
    const callToAPI = () =>{
        
         fetch('http://localhost:8080/api/test/t11') 
         .then(response =>response.json())
         .then(data =>{
            setList(data.persons);
         }).catch(error =>{
            console.log(error);
         })
    }
    return(
        <>
        {list.map((item,index) =><h1>{Object.entries(item)
        .map(([key,value])=><>{key}:{value},</>)}<hr/></h1>)}

        {/* {list.map((item,index) =><h1>{Object.entries(item)
        .map(([key,value]) =><>{key}:{value},</>)}<hr/></h1>)} */}

        <button onClick={callToAPI}>Call To API</button>
        </>
    )
}