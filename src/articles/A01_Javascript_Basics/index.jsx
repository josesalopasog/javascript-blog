import GradientText from "../../components/GradientText";


const A01_Javascript_Basics = () => {
    return (
        <article className="article">
            <h2><GradientText>1. JavaScript Basics</GradientText></h2>
            <p>
                JavaScript is a high-level interpreted programming language that runs in the browser and allows web applications to be interactive, logic, and  have dynamic behavior. It is also one of the three core technologies of web development, alongside HTML and CSS.
            </p>
            <h3>Key Features of JavaScript:</h3>
            <ul className="article-list">
                <li><strong>Interpreted Language:</strong> JavaScript code is executed line by line by the browser's JavaScript engine without the need for prior compilation.</li>
                <li><strong>Dynamically Typed:</strong> Variables in JavaScript can hold values of any type, and their types can change at runtime.</li>
                <li><strong>Object-Oriented:</strong> JavaScript supports object-oriented programming concepts, allowing the creation of objects and the use of prototypes for inheritance.</li>
                <li><strong>Event-Driven:</strong> JavaScript can respond to user actions and events, making it suitable for creating interactive web applications.</li>
                <li><strong>First-Class Functions:</strong> Functions in JavaScript are treated as first-class citizens, meaning they can be assigned to variables, passed as arguments, and returned from other functions.</li>
            </ul>
            <h3>Where Javascript runs:</h3>
            <p>JavaScript can run in multiple environments such as:</p>
            <ul className="article-list">
                <li>Web browsers (client-side) Ej.(Chrome, Firebox, Edge, etc) </li>
                <li>Node.js (server-side)</li>
                <li>Mobile applications (React Native, etc.)</li>
                <li>Desktop applications (Electron, etc.)</li>
            </ul>
        </article>
    );
};

export default A01_Javascript_Basics;