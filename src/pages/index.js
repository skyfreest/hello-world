import React from "react"
import Layout from "../components/layout";
import Hero from "../components/hero";
import PostLink from "../components/post-link";
import "../styles/index.css";
import { graphql } from "gatsby";
import SEO from "../components/Seo"

export default function Home({data}) {
  return (
    <Layout>
      
        <SEO title="Blog" description="Gatsby"/>
        <Hero/>
        <br />
        <div className="post-grid">
          {data.allContentfulPost.edges.map(edge =>
          <PostLink key={edge.node.slug} post={edge.node} />
          )}
        </div>
      <br />
    </Layout>
  )
}

export const query = graphql`
    query allContentfulPost {
      allContentfulPost {
        edges {
          node {
            title
            image {
              title
              file {
                url
              }
            }
            description {
              description
            }
            slug
            updatedAt(locale: "ja-JP", formatString: "YYYY年MM月DD日")
          }
        }
      }
    }
`
