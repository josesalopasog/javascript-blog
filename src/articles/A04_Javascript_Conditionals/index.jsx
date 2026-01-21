import GradientText from "../../components/GradientText";


const A04_Javascript_Conditionals = () => {
    return (
        <article className="article">
            <h2><GradientText>4. Conditionals</GradientText></h2>
            <p>
                Conditionals in JavaScript are used to perform different actions based on different conditions. The primary conditional statements in JavaScript include:
            </p>
            <h3>If Statement:</h3>
            <p>
                The if statement executes a block of code if a specified condition is true.
            </p>
            <pre>
                {`if (condition) {
    // code to be executed if condition is true 
}`}
            </pre>
            <h3>If...Else Statement:</h3>
            <p>
                The if...else statement executes one block of code if a condition is true, and another block if the condition is false.
            </p>
            <pre>
                {`if (condition) {      
    // code to be executed if conditon is true
} else {        
    // code to be executed if condition is false
}`}
            </pre>
            <h3>Else If Statement:</h3>
            <p>
                The else if statement allows you to specify a new condition to test if the first condition is false.
            </p>
            <pre>
                {`if (condition1) {
    // code to be executed if condition1 is true
} else if (condition2) {
    // code to be executed if condition2 is true
} else {
    // code to be executed if both conditions are false
}`}

            </pre>
            <h3>Switch Statement:</h3>
            <p>
                The switch statement is used to perform different actions based on different possible values of a variable or expression.
            </p>
            <pre>
                {`switch (expression) {
    case value1:
        // code to be executed if expression === value1
        break;
    case value2:
        // code to be executed if expression === value2
        break;
    default:
        // code to be executed if expression doesn't match any case
}`}
            </pre>

        </article>
    );
};

export default A04_Javascript_Conditionals;