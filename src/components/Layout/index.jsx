import A01_Javascript_Basics from "../../articles/A01_Javascript_Basics";
import A02_Javascript_DataTypes from "../../articles/A02_Javascript_DataTypes";
import A03_Javascript_Operators from "../../articles/A03_Javascript_Operators";
import Header from "../Header"

const Layout = () => {
    return(
        <>
            <Header/>
            <main>
                <A01_Javascript_Basics />
                <A02_Javascript_DataTypes />
                <A03_Javascript_Operators />
            </main>
        </>
    )
}

export default Layout;