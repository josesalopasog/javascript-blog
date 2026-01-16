//Components ⬇️
import GradientText from "../GradientText";
import DropdownMenuButton from "../DropdownMenuButton";
import ThemeButton from "../ThemeButton";
import ThemeLogo from "../ThemeLogo";
//Assets ⬇️
import logo_dark from "../../assets/svg/cyberjs-logo.svg";
import logo_light from "../../assets/svg/cyberjs-dark-logo.svg"
//Styles ⬇️
import "./styles.css";
import LanguageSwitcher from "../LangSwitcher";

const Header = () => {
    return (
        <>
            <header>
                <div className="header-first-column">
                    <ThemeLogo
                        srcDark={logo_dark}
                        srcLight={logo_light}
                        className="header-logo"
                    />
                    <GradientText className="header-text">
                        <span>Blog</span>
                    </GradientText>
                </div>
                <nav className="header-second-column">
                    <h2>Learning JavaScript</h2>
                </nav>
                <div className="header-third-column">
                    <LanguageSwitcher className="header-lang-button" />
                    <ThemeButton className="header-theme-button" />
                </div>
            </header>
        </>
    )
}

export default Header;