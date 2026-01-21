import GradientText from "../../components/GradientText";


const A09_Javascript_DOM = () => {
    return (
        <article className="article">
            <h2><GradientText>9. JavaScript DOM Manipulation</GradientText></h2>
            <p>
                The Document Object Model (DOM) is a programming interface for web documents. It represents the page so that programs can change the document structure, style, and content. JavaScript can be used to manipulate the DOM to create dynamic web pages.
            </p>
            <h2>Selecting Elements</h2>
            <p> 
                You can select elements in the DOM using various methods provided by the `document` object:
            </p>    
            <pre>   
                {`// Select an element by ID
const element = document.getElementById('myElement');
// Select elements by class name


const elements = document.getElementsByClassName('myClass');    
// Select elements by tag name

const divs = document.getElementsByTagName('div');  
// Select the first element that matches a CSS selector 
const firstDiv = document.querySelector('div');
// Select all elements that match a CSS selector
const allDivs = document.querySelectorAll('div');`}
            </pre>
            <h3>Modifying Elements</h3>
            <p>

                Once you have selected an element, you can modify its properties, attributes, and styles:
            </p>    
            <pre>

                {`// Change the text content of an element

element.textContent = 'New Text Content';   
// Change the HTML content of an element
element.innerHTML = '<span>New HTML Content</span>';    

// Change the style of an element   
element.style.color = 'red';    
element.style.fontSize = '20px';
// Set an attribute of an element

element.setAttribute('data-custom', 'value');`}

            </pre>  
            <h3>Creating and Removing Elements</h3>
            <p> 
                You can create new elements and add them to the DOM, as well as remove existing elements:
            </p>    
            <pre>
                {`// Create a new element

const newDiv = document.createElement('div');   
newDiv.textContent = 'I am a new div!';
// Append the new element to the body

document.body.appendChild(newDiv);
// Remove an element from the DOM
element.remove();`}

            </pre>

            <h3>Event Handling</h3>

            <p> 

                You can add event listeners to elements to respond to user interactions when they occur like:    
            </p>    
            <ul className="article-list">
                <li>click</li>
                <li>mouseover</li>
                <li>mouseout</li>
                <li>keydown</li>
                <li>keyup</li>
                <li>submit</li>
            </ul>
            <pre>
                {`// Add a click event listener to an element
element.addEventListener('click', function() {
    alert('Element clicked!');
});`}
            </pre>
            
        </article>
    );
}   

export default A09_Javascript_DOM;
