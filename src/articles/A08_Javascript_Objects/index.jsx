import GradientText from "../../components/GradientText";


const A08_Javascript_Objects = () => {
    return (
        <article className="article">
            <h2><GradientText>8. Objects in JavaScript</GradientText></h2>
            <p>
                Objects in JavaScript are collections of key-value pairs that allow you to store and manage related data and functionality. They are a fundamental part of JavaScript and are used extensively in web development. Objects can represent real-world entities, configurations, or any structured data.
            </p>
            <h3>Creating Objects:</h3>
            <p>
                There are several ways to create objects in JavaScript:
            </p>
            <h4>Object Literal:</h4>
            <p>
                The most common way to create an object is by using an object literal, which is a comma-separated list of key-value pairs enclosed in curly braces.
            </p>
            <pre>
                {`const person = {
    name: 'John',   
    age: 30,
    isStudent: false
};`}

            </pre>

            <h4>Using the Object Constructor:</h4>
            <p>
                You can also create an object using the built-in Object constructor.
            </p>
            <pre>
                {`const person = new Object();  
person.name = 'John';   
person.age = 30;    

person.isStudent = false;`}

            </pre>

            <h4>Using Classes:</h4>
            <p>
                ES6 introduced classes, which provide a more structured way to create objects and handle inheritance.
            </p>
            <pre>

                {`class Person {    
    constructor(name, age, isStudent) {
        this.name = name;
        this.age = age;
        this.isStudent = isStudent;
    }
}
const person = new Person('John', 30, false);`}

            </pre>
            <h3>Accessing Object Properties:</h3>
            <p>
                You can access object properties using dot notation or bracket notation.

            </p>
            <pre>
                {`// Dot Notation
console.log(person.name); // Output: John   
// Bracket Notation
console.log(person['age']); // Output: 30`}

            </pre>

            <h3>Adding and Modifying Properties:</h3>
            <p>
                You can add new properties or modify existing properties of an object using dot notation or bracket notation.
            </p>
            <pre>
                {`// Adding a new property  
person  
.address = '123 Main St';
// Modifying an existing property   
person.age = 31;`}

            </pre>
            <h3>Methods:</h3>
            <p>
                Objects can also contain functions as properties, which are called methods. Methods allow objects to perform actions or operations related to their data.
            </p>

            <pre>
                {`const person = {  
    name: 'John',   
    age: 30,
    greet: function() { 


        console.log('Hello, my name is ' + this.name);  
    }   
};  

person.greet(); // Output: Hello, my name is John`}

            </pre>
            <h3>Object Destructuring:</h3>
            <p>
                Object destructuring is a convenient way to extract multiple properties from an object and assign them to variables.
            </p>
            <pre>
                {`const person = {
    name: 'John',   
    age: 30,    
    isStudent: false
};
const { name, age } = person;

console.log(name); // Output: John  
console.log(age); // Output: 30`}

            </pre>
            <h3>Iterating Over Object Properties:</h3>
            <p>
                You can iterate over the properties of an object using a for...in loop.

            </p>
            <pre>
                {`const person = {
    name: 'John',   
    age: 30,
    isStudent: false
};  
for (let key in person) {

    console.log(key + ': ' + person[key]);
}`}

            </pre>
            <h3>Object Methods:</h3>
            <p>
                JavaScript provides several built-in methods for working with objects, such as Object.keys(), Object.values(), and Object.entries().
            </p>
            <pre>
                {`const person = {

    name: 'John',

    age: 30,    
    isStudent: false    
};
console.log(Object.keys(person)); // Output: ['name', 'age', 'isStudent']  
console.log(Object.values(person)); // Output: ['John', 30, false]  
console.log(Object.entries(person)); // Output: [['name', 'John'], ['age', 30], ['isStudent', false]]`}
            </pre>
            <h3>Spread Operator:</h3>
            <p>
                The spread operator (...) allows you to expand an array or object into individual elements or properties.
            </p>
            <pre>
                {`const person = {
    name: 'John',
    age: 30,
    isStudent: false
};
const newPerson = { ...person, address: '123 Main St' };
console.log(newPerson); // Output: { name: 'John', age: 30, isStudent: false, address: '123 Main St' }`}
            </pre>

        </article>
    )
}
export default A08_Javascript_Objects;