import GradientText from "../../components/GradientText";


const A03_Javascript_Operators = () => {
    return (
        <article className="article">
            <h2><GradientText>3. Operators</GradientText></h2>
            <p>
                JavaScript provides a variety of operators to perform operations on variables and values. These operators can be categorized into several types:
            </p>
            <h3>Arithmetic Operators:</h3>
            <ul className="article-list">
                <li><strong>+</strong> : Addition</li>
                <li><strong>-</strong> : Subtraction</li>
                <li><strong>*</strong> : Multiplication</li>
                <li><strong>/</strong> : Division</li>
                <li><strong>%</strong> : Modulus (Remainder)</li>
                <li><strong>++</strong> : Increment</li>
                <li><strong>--</strong> : Decrement</li>
            </ul>

            <h3>Comparison Operators:</h3>
            <ul className="article-list">
                <li><strong>==</strong> : Equal to</li>
                <li><strong>===</strong> : Strict equal to (checks value and type)</li>
                <li><strong>!=</strong> : Not equal to</li>
                <li><strong>!==</strong> : Strict not equal to</li>
                <li><strong>&gt;</strong> : Greater than</li>
                <li><strong>&lt;</strong> : Less than</li>
                <li><strong>&gt;=</strong> : Greater than or equal to</li>
                <li><strong>&lt;=</strong> : Less than or equal to</li>
            </ul>
            <h3>Logical Operators:</h3>
            <ul className="article-list">
                <li><strong>&amp;&amp;</strong> : Logical AND</li>
                <li><strong>||</strong> : Logical OR</li>
                <li><strong>!</strong> : Logical NOT</li>
            </ul>
            <h3>Assignment Operators:</h3>
            <ul className="article-list">
                <li><strong>=</strong> : Assignment</li>
                <li><strong>+=</strong> : Addition assignment</li>
                <li><strong>-=</strong> : Subtraction assignment</li>
                <li><strong>*=</strong> : Multiplication assignment</li>
                <li><strong>/=</strong> : Division assignment</li>
                <li><strong>%=</strong> : Modulus assignment</li>
            </ul>
            <h3>Other Operators:</h3>
            <ul className="article-list">
                <li><strong>typeof</strong> : Returns the type of a variable.</li>
                <li><strong>instanceof</strong> : Checks if an object is an instance of a specific class or constructor.</li>
                <li><strong>?:</strong> : Ternary operator for conditional expressions.</li>
            </ul>
        </article>
    );
};

export default A03_Javascript_Operators;