import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout";
import SEO from "../components/Seo";
import "../styles/404.css";

export default function NotFound() {
    return (
        <Layout>
            <SEO title="404 Not Found" description="ページが見つかりません"/>
            <div className="notFoundMsg">
                <h1>404 Not Found</h1>
                <Link to="/">Back Home</Link>
            </div>
        </Layout>
    )
}