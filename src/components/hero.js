import React from "react";
import "../styles/hero.css";
import LOGO_IMG from "../../static/skyIcon.png";

export default function Hero (){
    return (
        <div className="hero">
            <h1 className="heroText">
                皆様お疲れ様です。<br />
                勉強したこと、趣味、日々を気ままに投稿<br/>
            </h1>
            <div className="heroAuthor">
                <img src={LOGO_IMG} className="heroAuthorImage" alt="avatar"></img>
                <p className="heroAuthorText">
                    Written by 晴<br/>
                </p>
            </div>
            <hr/>
        </div>
    )
}