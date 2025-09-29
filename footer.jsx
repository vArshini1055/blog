import React from "react";
import "../component/css/footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">
      <h2>© {new Date().getFullYear()} My Blog. All Rights Reserved.</h2>
    </footer>
  );
}

export default Footer;
