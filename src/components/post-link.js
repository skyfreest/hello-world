import React from "react";
import "../styles/post-link.css"
import { Link } from "gatsby";

export default function PostLink({ post }) {

    const { title, createdAt, image } = post; /*, image */
    const description = post.description.description;
    const pageLink = `/post/${post.slug}/`

    return (
        <Link to={pageLink} className="post-link-anchor">
            <div className="post-link"> 
            <div className="post-link-text">
            <h2>{title}</h2>
            <p className="post-link-body">{description}</p>
            <p className="post-link-date">{createdAt}</p>
            </div>
            </div>
    </Link>
    )
}

/*
 v</div>
 <div>
<img src={image.file.url} className="post-link-image" alt="post-cover"></img>
</div> 
*/
