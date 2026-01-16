import axios from 'axios';
export default function FecthAPIWithAxiosAyncAnsAwait(){
    const test = async() =>{
        console.log(1);
          await axios.get('https://jsonplaceholder.typicode.com/posts')
          .then((res) =>{
            console.log(res);

          }).catch((error) =>{
            console.log(error);
          });
          console.log(2);
          console.log(3);
          console.log(4);
          console.log(5);
    }
    return(
        <>
        <button onClick={test}>Test</button>
        </>
    )
}