import React from "react";
import {useNavigate } from "react-router";

function Content(){
    const navigate = useNavigate();
    function ClickHandler(){
        navigate("/support");
    }
    function backHandler(){
        navigate(-1);
    }
    return(<div>
        Content Page
        <button onClick={ClickHandler}>Move to support page</button>
        <button onClick={backHandler}>Go back</button>

    </div>);
}
export default Content;