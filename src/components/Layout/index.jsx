import A01_Javascript_Basics from "../../articles/A01_Javascript_Basics";
import A02_Javascript_DataTypes from "../../articles/A02_Javascript_DataTypes";
import A03_Javascript_Operators from "../../articles/A03_Javascript_Operators";
import A04_Javascript_Conditionals from "../../articles/A04_Javascript_Conditionals";
import A05_JavaScript_Loops from "../../articles/A05_Javascript_Loops";
import A06_Javascript_Functions from "../../articles/A06_Javascript_Functions";
import A07_Javascript_Arrays from "../../articles/A07_Javascript_Arrays";
import A08_Javascript_Objects from "../../articles/A08_Javascript_Objects";
import A09_Javascript_DOM from "../../articles/A09_Javascript_DOM";
import A10_Javascript_Asynchronism from "../../articles/A10_Javascript_Asynchronism";
import A11_Javascript_ES6 from "../../articles/A11_Javascript_ES6";
import Header from "../Header"

const Layout = () => {
    return(
        <>
            <Header/>
            <main>
                <A01_Javascript_Basics />
                <A02_Javascript_DataTypes />
                <A03_Javascript_Operators />
                <A04_Javascript_Conditionals />
                <A05_JavaScript_Loops />
                <A06_Javascript_Functions />
                <A07_Javascript_Arrays />
                <A08_Javascript_Objects />
                <A09_Javascript_DOM />
                <A10_Javascript_Asynchronism />
                <A11_Javascript_ES6 />
            </main>
        </>
    )
}

export default Layout;