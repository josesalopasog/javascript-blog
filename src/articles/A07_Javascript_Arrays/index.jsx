import GradientText from "../../components/GradientText";


const A07_Javascript_Arrays = () => {
    return (
        <article className="article">
            <h2><GradientText>7. Arrays</GradientText></h2>
            <p> 
                Arrays in JavaScript are used to store multiple values in a single variable. They are ordered collections of items, which can be of any data type, including numbers, strings, objects, and even other arrays. Arrays are dynamic in size, meaning they can grow and shrink as needed.
            </p>
            <h3>Creating Arrays:</h3>
            <p> 
                You can create an array using square brackets [] or the Array constructor.
            </p>    
            <pre>   
                {`// Using square brackets  
const fruits = ['Apple', 'Banana', 'Cherry'];   
// Using the Array constructor  
const numbers = new Array(1, 2, 3, 4, 5);`}

            </pre>  
            <h3>Accessing Array Elements:</h3>  
            <p> 
                You can access array elements using their index, which starts at 0 for the first element.   
            </p>        
            <pre>
                {`const firstFruit = fruits[0]; // 'Apple'
const secondNumber = numbers[1]; // 2`} 

            </pre>
            <h3>Common Array Methods:</h3>
            <p> 
                JavaScript provides several built-in methods to manipulate arrays. Here are some commonly used ones:
            </p>
            <ul className="article-list">
                <li><strong>push()</strong>: Adds one or more elements to the end of an array.</li>
                <li><strong>pop()</strong>: Removes the last element from an array.</li>
                <li><strong>shift()</strong>: Removes the first element from an array.</li>
                <li><strong>unshift()</strong>: Adds one or more elements to the beginning of an array.</li>
                <li><strong>forEach()</strong>: Executes a provided function once for each array element.</li>
                <li><strong>map()</strong>: Creates a new array with the results of calling a provided function on every element in the calling array.</li>
                <li><strong>filter()</strong>: Creates a new array with all elements that pass the test implemented by the provided function.</li>
                <li><strong>reduce()</strong>: Executes a reducer function on each element of the array, resulting in a single output value.</li>   
                <li><strong>find()</strong>: Returns the first element that satisfies the provided testing function.</li>
                <li><strong>some()</strong>: Tests whether at least one element in the array passes the test implemented by the provided function.</li>
                <li><strong>every()</strong>: Tests whether all elements in the array pass the test implemented by the provided function.</li>
            </ul>
            <h3>Example:</h3>
            <pre>
                {`const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2); // [2, 4, 6, 8, 10]    
const evenNumbers = numbers.filter(num => num % 2 === 0); // [2, 4]
const sum = numbers.reduce((total, num) => total + num, 0); // 15`} 
            </pre>
            <h3>Multidimensional Arrays:</h3>
            <p> 
                JavaScript also supports multidimensional arrays, which are arrays of arrays. You can create and access elements in multidimensional arrays using multiple indices.
            </p>
            <pre>
                {`const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];  
const element = matrix[1][2]; // 6`}

            </pre>
        </article>
    );
}

export default A07_Javascript_Arrays;