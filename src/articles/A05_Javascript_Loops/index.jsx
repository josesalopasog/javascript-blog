import GradientText from "../../components/GradientText";


const A05_JavaScript_Loops = () => {
    return (
        <article className="article">
            <h2><GradientText>5. Loops</GradientText></h2>
            <p>
                Loops in JavaScript are used to execute a block of code multiple times as long as a specified condition is true. The primary loop statements in JavaScript include:
            </p>
            <h3>For Loop:</h3>
            <p>
                The for loop is used to run a block of code a specific number of times.

            </p>
            <pre>
                {`for (initialization; condition; increment/decrement) {
    // code to be executed                          
}`}
            </pre>
            <h3>While Loop:</h3>
            <p>
                The while loop executes a block of code as long as a specified condition is true.
            </p>

            <pre>
                {`while (condition) {   
    // code to be executed  
                    
}`}

            </pre>
            <h3>Do...While Loop:</h3>
            <p>
                The do...while loop is similar to the while loop, but it guarantees that the code block will be executed at least once before checking the condition.
            </p>
            <pre>
                {`do {  
    // code to be executed  
                    
} while (condition);`}

            </pre>
        </article>

    )
}

export default A05_JavaScript_Loops;