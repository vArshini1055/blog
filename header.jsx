import React from "react";
import "../component/css/header.css";

function Header() {
  return (
    <header className="header">
      <h1 className="logo">My Blog</h1>
      <nav className="nav">
        <a href="#hero">Home</a>
        <a href="#blogs">Blogs</a>
        <a href="#footer">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
