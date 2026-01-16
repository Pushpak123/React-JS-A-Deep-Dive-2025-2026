 const  Level1Child = ({f1}) => { 
    return (<> 
        Level1Child begin <br /> 
        {/* sending the parameter from paraent to child component */}
        {/* pass the parameter ({firstName,age}) inside arraow function */}

       {/* First Name: { firstName } <br /> 
       Age: { age } <br />  */}



       {/* //sending array to the child  */}
       {/* {pass the parameter ({allNames}) inside arraow function} */}

        {/* Names: { allNames.join(', ') } <br /> */}

        {/* sending the json object to the child component */}
         {/* {pass the parameter ({obj}) inside arraow function} */}
        {/* First Name:{obj.firstName}<br/>
        Age:{obj.age}<br/>
        Gender:{obj.gender}<br/> */}

        {/* // sending the array to the json object */}
           {/* {pass the parameter ({data}) inside arraow function} */}

        {/* {data.map(obj=><>
        First Name:{obj.firstName}<br/>
        age:{obj.age}<br/>
        gender:{obj.gender}<br/>
        
        </>)} */}

           {/* sending function itself as an input to the child and child executing 
        the same function (callback)  */}
        <button type='button' onClick={f1}>Click</button><br/>





        Level1Child end <br /> 
    </>) 
} 
export default Level1Child;