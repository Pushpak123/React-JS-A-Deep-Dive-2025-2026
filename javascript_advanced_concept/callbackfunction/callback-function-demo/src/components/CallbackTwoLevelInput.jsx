export default function CallbackTwoLevelInput(){
 const test1 = (arg1) =>{
    console.log("from test1:"+arg1);
 }  
 const test2 = (f1,arg1) =>{
    console.log("test2 begin:"+arg1);
    var results=100;
    f1(results);
    console.log("test2 end");
 }
 const test3 = (f1,arg1) =>{
    console.log("test3 begins:"+arg1);
    var results=200;
    f1(results);
    console.log("test3 end");

 }
 const test4 = () =>{
    test3((arg1) =>test2(test1,arg1),300);
 }
    return(
        <>
        <button onClick={test4}>Test</button>
        </>
    )
}