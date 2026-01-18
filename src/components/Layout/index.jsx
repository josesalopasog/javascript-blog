import A01_Javascript_Basics from "../../articles/A01_Javascript_Basics";
import A02_Javascript_DataTypes from "../../articles/A02_Javascript_DataTypes";
import A03_Javascript_Operators from "../../articles/A03_Javascript_Operators";
import A04_Javascript_Conditionals from "../../articles/A04_Javascript_Conditionals";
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
            </main>
        </>
    )
}

export default Layout;