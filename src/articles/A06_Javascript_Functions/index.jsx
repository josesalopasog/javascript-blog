import GradientText from "../../components/GradientText";


const A06_Javascript_Functions = () => {
    return (
        <article className="article">
            <h2><GradientText>6. Functions and Scope</GradientText></h2>
            <p>
                Functions in JavaScript are reusable blocks of code that perform a specific task. They can take inputs, called parameters, and can return an output. Functions help in organizing code and promoting code reusability. There are several ways to define functions in JavaScript:
            </p>
            <h3>Function Declaration:</h3>
            <p>
                A function declaration defines a named function.
            </p>
            <pre>
                {`function functionName(parameters) {   
    // code to be executed  
}`}
            </pre>
            <h3>Function Expression:</h3>
            <p>
                A function expression defines a function as part of a larger expression, typically assigned to a variable.
            </p>
            <pre>
                {`const functionName = function(parameters) {   
    // code to be executed  
};`}
            </pre>
            <h3>Arrow Function:</h3>
            <p>
                An arrow function is a shorter syntax for writing function expressions, introduced in ES6.
            </p>
            <pre>
                {`const functionName = (parameters) => {
    // code to be executed  
};`}
            </pre>
            <h3>Function Invocation:</h3>
            <p>
                To execute a function, you need to invoke or call it using its name followed by parentheses.
            </p>
            <pre>
                {`functionName(arguments);`}
            </pre>

            <h3>Parameters and return values</h3>
            <p>
                Functions can accept parameters, which are values passed into the function when it is called. Functions can also return a value using the return statement.
            </p>
            <pre>
                {`function add(a, b) {
    return a + b;
}
const sum = add(2, 3); // sum will be 5`}
            </pre>

            <h3>Scope:</h3>
            <p>
                Scope determines the accessibility of variables and functions in different parts of the code. JavaScript has two main types of scope: global scope and local scope.
            </p>
            <ul className="article-list">
                <li><strong>Global Scope:</strong> Variables declared outside of any function have global scope and can be accessed from anywhere in the code.</li>
                <li><strong>Local Scope:</strong> Variables declared within a function have local scope and can only be accessed within that function.</li>
            </ul>

            <h3>Hoisting: </h3>
            <p>
                Hoisting is a JavaScript mechanism where variable and function declarations are moved to the top of their containing scope during the compilation phase. This means that functions declared using function declarations can be called before they are defined in the code.
            </p>
            <pre>
                {`hoistedFunction(); // This works because of hoisting

function hoistedFunction() {
    console.log("This function is hoisted!");
}`} 
            </pre>  
            <h3>Default Parameters:</h3>
            <p>
                Default parameters allow you to specify default values for function parameters. If no value is passed for a parameter, the default value will be used.
            </p>
            <pre>
                {`function greet(name = "Guest") {
    console.log("Hello, " + name);
}
greet(); // Output: Hello, Guest
greet("John"); // Output: Hello, John`}
            </pre>

        </article>
    )
}

export default A06_Javascript_Functions;