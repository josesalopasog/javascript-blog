import GradientText from "../../components/GradientText";


const A10_Javascript_Asynchronism = () => {
    return (
        <article className="article">
            <h2><GradientText>10. JavaScript Asynchronism</GradientText></h2>
            <p>
                Asynchronous programming in JavaScript allows you to perform tasks without blocking the main thread, enabling smoother user experiences. Common asynchronous patterns include callbacks, promises, and async/await.
            </p>
            <h3>Callbacks</h3>
            <p>     
                A callback is a function passed as an argument to another function, which is executed after the completion of an asynchronous operation:
            </p>
            <pre>
                {`// Example of a callback function
function fetchData(callback) {
    setTimeout(() => {      
        const data = 'Sample Data';
        callback(data); 
    }, 1000);
}       
fetchData((data) => {   
    console.log('Received:', data);
});`}

            </pre>  
            <h3>Promises</h3>
            <p> 
                A promise represents the eventual completion (or failure) of an asynchronous operation and its resulting value: 
            </p>
            <pre>
                {`// Example of a promise
function fetchData() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {  
            const data = 'Sample Data'; 

            resolve(data);
        }, 1000);
    });
}   
fetchData().then((data) => {  
    console.log('Received:', data);
})
.catch((error) => {    
    console.error('Error:', error);
});`}

            </pre>  
            <h3>Async/Await</h3>
            <p>
                The async/await syntax provides a more readable way to work with promises by allowing you to write asynchronous code that looks synchronous:
            </p>    

            <pre>   
                {`// Example of async/await
async function fetchData() {

    return new Promise((resolve, reject) => {   
        setTimeout(() => {  
            const data = 'Sample Data';
            resolve(data);
        }, 1000);
    }); 
}   
async function getData() {  
    try {   
        const data = await fetchData(); 
        console.log('Received:', data); 
    } catch (error) {   
        console.error('Error:', error); 
    }   
}   
getData();`}

            </pre>
            <h3>Fetch API</h3>
            <p>
                The Fetch API is a modern way to make HTTP requests in JavaScript, providing a more powerful and flexible alternative to XMLHttpRequest:
            </p>
            <pre>
                {`// Example of using Fetch API
fetch('https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log('Received:', data))
    .catch(error => console.error('Error:', error));`}
            </pre>
            <h3>Error Handling with try/catch</h3>
            <p>
                When using async/await, you can handle errors using try/catch blocks:
            </p>
            <pre>
                {`// Example of error handling with try/catch
async function getData() {
    try {
        const response = await fetch('https://api.example.com/data');

                    
        if (!response.ok) {
                    
                    
            throw new Error('Network response was not ok'); 
                    
        }

        const data = await response.json(); 
        console.log('Received:', data);
    } catch (error) {   
        console.error('Error:', error);

    }   
}
getData();`}
            </pre>  
        </article>
    );
}   
export default A10_Javascript_Asynchronism;