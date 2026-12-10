import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {faCartShopping, faTags,} from "@fortawesome/free-solid-svg-icons";
const Header=()=>{
    return(
        <header className="header">
            <div className="container">
            <a href="/" className="link">
            <FontAwesomeIcon icon={faTags} className="faIcons"/>
            <span className="brand-title">Chaurasiya Stickers</span>
            </a>
            <nav className="Storenav">
            <ul>
                <li>
                    <a href="/" className="navLink">
                    Home</a>
                </li>
                <li>
                    <a href="/About" className="navLink">
                    About</a>
                </li>
                <li>
                    <a href="/contact" className="navLink">
                    Contact</a>
                </li>
                <li>
                    <a href="/login" className="navLink">
                    Login</a>
                </li>
                <li>
                    <a href="/cart" className="navLink">
                    <FontAwesomeIcon icon={faCartShopping}/>
                    </a>
                </li>
               
            </ul>
            </nav>
        </div>

        </header>
    );
};

export default Header;