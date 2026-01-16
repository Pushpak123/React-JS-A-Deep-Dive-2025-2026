export default function PromiseObjectChainDemo(){
    const doTask1 = (arg1) =>{
        return new Promise((resolved,reject)=>{
            console.log("from dotask1:"+arg1);
            return resolved(arg1+200);
        })
    }
    const doTask2 = (arg1) =>{
        return new Promise((resolved,reject) =>{
            console.log("from dotask2:"+arg1);
            return resolved(arg1+300);
        })
    }
    const doTask3 = (arg1) =>{
        return new Promise((resolved,reject) =>{
            console.log("from dotask3:"+arg1);
            return resolved(arg1+400);
        })
    }
    const test = () =>{
        doTask1(20)
        .then((result1) =>doTask2(result1))
        .then((result2) =>doTask2(result2))
        .then((finalResult) =>console.log("final result:"+finalResult))
        .catch(error =>{
            console.log(error);
        }
        )
    }
    return(
        <>
        <button onClick={test}>Test</button>
        
        </>
    )
}