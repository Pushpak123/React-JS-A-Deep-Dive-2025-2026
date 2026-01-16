import { useNames } from "./ContextMain";
import React from 'react';

const Level1Child = () =>{
    const names=useNames();
    return(
        <>
      from Level1Child: {names.join(', ') }<br/>
        </>
    )
}
export default Level1Child;