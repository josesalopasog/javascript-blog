import GradientText from "../../components/GradientText";


const A02_Javascript_DataTypes = () => {
    return (
        <article className="article">
            <h2><GradientText>2. Data Types and Syntax</GradientText></h2>
            <p>
                JavaScript has several built-in data types that can be categorized into primitive and non-primitive types. Understanding these data types is essential for effective programming in JavaScript.
            </p>
            <h3>Primitive Data Types:</h3>
            <ul className="article-list">
                <li><strong>Number:</strong> Represents both integer and floating-point numbers.</li>
                <li><strong>String:</strong> Represents a sequence of characters enclosed in single or double quotes.</li>
                <li><strong>Boolean:</strong> Represents a logical entity that can have two values: true or false.</li>
                <li><strong>Undefined:</strong> A variable that has been declared but not assigned a value has the value undefined.</li>
                <li><strong>Null:</strong> Represents the intentional absence of any object value.</li>
                <li><strong>Symbol:</strong> A unique and immutable primitive value used as the key of an object property.</li>
                <li><strong>BigInt:</strong> Represents integers with arbitrary precision.</li> 
            </ul>
            <h3>Non-Primitive Data Types:</h3>
            <ul className="article-list">
                <li><strong>Object:</strong> A collection of key-value pairs. Objects can represent complex data structures and can contain properties and methods.</li>
                <li><strong>Array:</strong> A special type of object used to store ordered collections of values. Arrays are zero-indexed and can hold values of different types.</li>
                <li><strong>Function:</strong> A block of reusable code that can be defined and invoked. Functions are also treated as first-class citizens in JavaScript.</li>
            </ul>
            <h3>Basic Syntax:</h3>
            <p>JavaScript syntax includes rules for writing code, such as:</p>
            <ul className="article-list">
                <li><strong>Variables:</strong> Declared using var, let, or const keywords. </li>
                <li><strong>Functions:</strong> Defined using the function keyword or arrow function syntax. </li>
                <li><strong>Comments:</strong> Used to add explanatory notes in the code. Example: <code>// This is a comment</code></li>
            </ul>
            <h3>Difference between var, let, and const:</h3>
            <ul className="article-list">
                <li><strong>var:</strong> Function-scoped and can be redeclared and reassigned. </li>
                <li><strong>let:</strong> Block-scoped and can be reassigned but not redeclared. </li>
                <li><strong>const:</strong> Block-scoped and cannot be reassigned or redeclared. </li>
            </ul>
        </article>
    );
};

export default A02_Javascript_DataTypes;