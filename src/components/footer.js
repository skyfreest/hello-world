import React from "react";
import "../styles/footer.css"

export default function Footer() {

    return (
        <footer className="footer">
            <br/>
            当サイトは、作者個人の趣味で運営しているサイトです。<br/>
            二次創作作品は、原作・原作者・出版社等とは一切関係ありません。<br/>
            @{new Date().getFullYear()} 晴 All Rights Reserved.
        </footer>
    )

}