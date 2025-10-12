// src/templates/post.js
import React from "react"
import "../styles/post.css"
import Layout from "../components/layout";
import { Link } from "gatsby";
import SEO from "../components/Seo"

export default function Post({ pageContext }) {
    const { title, createdAt, image } = pageContext.post;
    const description = pageContext.post.description.description;
    const body = pageContext.post.body.childMarkdownRemark.html;

    return (
        <Layout>
            <SEO title={title} description={description} />
            <div className="post-header">
                <h1>{title}</h1>
                <p className="post-date">{createdAt}</p>
            </div>
            <div dangerouslySetInnerHTML={{ __html: body }} className="post-body" />
            
            <Link to="/">Back to Home</Link>
        </Layout>
    )
}
