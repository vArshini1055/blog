import React, { useState, useEffect } from "react";
import "../component/css/blog.css";

function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const dummyPosts = [
      { id: 1, title: " Basics of react", content: "React is a JavaScript library for building user interfaces, primarily for single-page applications." },
      { id: 2, title: "Hooks concept in React", content: "React Hooks are functions that allow you to hook into React state and lifecycle feature." },
      { id: 3, title: "Advanced model React", content: "Advanced React encompasses a range of concepts, techniques, and patterns that extend beyond the foundational understanding of React hooks, components, and basic state management. ." },
    ];
    setPosts(dummyPosts);
  }, []);

  return (
    <section className="blogs" id="blogs">
      <h1>BLOGS</h1>
      <div className="blog-list">
        {posts.map((post) => (
          <div key={post.id} className="blog-card">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;
