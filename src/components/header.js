import React from "react";
import {Link} from "gatsby";
/*import LOGO_IMG from "../../static/skyIcon.png";*/
import HEADER_IMG from "../../static/header-test.png";
import "../styles/header.css";

export default function Header() {
    return(
        <header>
            <Link to="/">
            <img src={HEADER_IMG} className="headerImage" alt="head"></img>
            </Link>
            
        </header>
        
    )
}