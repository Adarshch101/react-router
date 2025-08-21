import React from "react";
import { useNavigate } from "react-router";

function About(){
    const navigate = useNavigate();

    function clickHandler(){
        navigate("/content");
    }
    
    return(<div>About Page
        <button onClick={clickHandler}>Move to content page</button>
    </div>);
}
export default About;