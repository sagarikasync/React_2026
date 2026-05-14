//JSX -> JavaScript XML

import { createElement } from "react";

//JSX is a syntax extension that lets you  write HTML-Like code inside JavaScript. It's primarily used in react.

//Vanilla.js : pure form of Javascript


// function createElementJS(){
//     const h1 = document.createElement("h1");
//     const p = document.createElement("p");

// h1.setAttribute("class", "heading");
// const body = document.querySelector("body");
// body.append(h1, p);

// }
// createElementJS();

//1.agile method(step by step for make complex projects)  2.waterfal method(shortcut projects)

//USING JSX:
// ==================

//1. in name first letter should be uppercase while creating a function.
//2. JSX must return(<div> </div));
//3. jsx call: <CreateElementJS()/>


function CreateElementJS(){
     
    return (
    <>    //fragment(wrap multiple div)/uses all html element

    
        <div className="container">
            <h1>Heading</h1>
            <p>Paragraph</p>
        </div>
    </>
);
}
<CreateElementJS/>;