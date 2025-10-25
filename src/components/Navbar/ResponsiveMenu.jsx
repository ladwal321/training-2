// src/components/Navbar/ResponsiveMenu.jsx
import React from "react";
import { Link } from "react-router-dom";
import { NavbarMenu } from "../../mockData/data";
import { PiShoppingCartThin } from "react-icons/pi";

const ResponsiveMenu = ({ open, onLinkClick }) => {
  return (
    <div
      className={`fixed top-0 left-0 w-full h-full bg-black/90 backdrop-blur-md z-40 transform transition-transform duration-300 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex flex-col items-center justify-center h-full gap-8 text-white text-2xl font-semibold">
        {NavbarMenu.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            onClick={onLinkClick} // Close menu on click
            className="hover:text-orange-500 transition duration-300"
          >
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ResponsiveMenu;
