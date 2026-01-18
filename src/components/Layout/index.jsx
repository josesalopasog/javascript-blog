import A01_Javascript_Basics from "../../articles/A01_Javascript_Basics";
import A02_Javascript_Basics from "../../articles/A02_Javascript_Functions";
import Header from "../Header"

const Layout = () => {
    return(
        <>
            <Header/>
            <main>
                <A01_Javascript_Basics />
                <A02_Javascript_Basics />
            </main>
        </>
    )
}

export default Layout;