import GradientText from "../../components/GradientText";

const A11_Javascript_ES6 = () => {
    return(
        <article className="article">
            <h3><GradientText>ES6 (ECMAScript 2015)</GradientText></h3>
            <p>
                ES6, also known as ECMAScript 2015, is a major update to JavaScript that introduced many new features and improvements to the language. Some of the key features of ES6 include:
            </p>
            <ul className="article-list">
                <li><strong>Let and Const:</strong> New ways to declare variables with block scope using <code>let</code> and constants using <code>const</code>.</li>
                <li><strong>Arrow Functions:</strong> A shorter syntax for writing functions using the <code>=&gt;</code> notation.</li>
                <li><strong>Template Literals:</strong> A new way to create strings using backticks (<code>`</code>) that allows for multi-line strings and string interpolation.</li>
                <li><strong>Destructuring Assignment:</strong> A syntax that allows you to unpack values from arrays or properties from objects into distinct variables.</li>
                <li><strong>Default Parameters:</strong> The ability to set default values for function parameters.</li>
                <li><strong>Modules:</strong> A standardized way to organize and reuse code using <code>import</code> and <code>export</code> statements.</li>
                <li><strong>Rest and Spread Operators:</strong> The <code>...</code> syntax that allows for variable number of arguments in functions (rest) and expanding arrays or objects (spread).</li>
                <li><strong>Classes:</strong> A new syntax for creating objects and handling inheritance using the <code>class</code> keyword.</li>
                <li><strong>Promises:</strong> A new way to handle asynchronous operations, providing a cleaner alternative to callbacks.</li>
                <li><strong>Enhanced Object Literals:</strong> New shorthand syntax for defining object properties and methods.</li>
                <li><strong>Optional Chaining:</strong> A syntax (<code>?.</code>) that allows you to safely access deeply nested properties without throwing an error if a property is undefined.</li>
                <li><strong>Nullish Coalescing:</strong> A new operator (<code>??</code>) that returns the right-hand side operand when the left-hand side operand is <code>null</code> or <code>undefined</code>.</li>
            </ul>
            <p>
                ES6 has significantly improved the readability, maintainability, and functionality of JavaScript, making it easier for developers to write complex applications.
            </p>
        </article>
    )
}       
export default A11_Javascript_ES6;