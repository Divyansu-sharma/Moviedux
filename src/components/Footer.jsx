import React from "react";
import '../styles.css';

const getyear = new Date().getFullYear()

function Footer(){
    return(
        <footer className="footer">
            <p className="footer-text">
                © {getyear} MovieDux, All rights reserved.
            </p>
        </footer>
    )
}
export default Footer