const Level1Child = ({arg1,arg2}) =>{
    return(
        <>
        {/* Sending state variable to a child (useState type)  */}
        Level1 child begins:{arg1}<br/>
        <button type='button' onClick={arg2}>Button1 in child</button><br/>
        Level1 child ends<br/>
        </>
    )
}
export default Level1Child;