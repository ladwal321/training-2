import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6 px-6 md:px-12">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4 md:gap-0">

        {/* Left: Copyright */}
        <p className="text-sm text-gray-300">
          &copy;  All rights reserved.
        </p>

        {/* Right: Contact Info */}
        <div className="text-sm text-gray-300 space-y-1">
          <p>📞 +91 1234567890</p>
          <p>📧 info@slgym.com</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
