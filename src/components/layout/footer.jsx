import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center p-3 mt-5">
      <p>© {new Date().getFullYear()} My Website. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;
