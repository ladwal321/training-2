import React, { useState } from "react";
import { PiShoppingCartThin } from "react-icons/pi";
import { MdMenu } from "react-icons/md";
import GymLogo from "../../assets/SL-Gym-Logo.png";
import ResponsiveMenu from "./ResponsiveMenu";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { NavbarMenu, ProgramsData, EquipmentData } from "../../mockData/data";
import { Link as ScrollLink } from "react-scroll";

const Navbar = ({ cart, addToCart, removeFromCart }) => {
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = () => {
    const results = [];
    Object.keys(ProgramsData).forEach((category) => {
      ProgramsData[category].forEach((plan) => {
        if (plan.title.toLowerCase().includes(searchQuery.toLowerCase())) {
          results.push({ ...plan, type: "Program" });
        }
      });
    });
    Object.keys(EquipmentData).forEach((category) => {
      EquipmentData[category].forEach((item) => {
        if (item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
          results.push({ ...item, type: "Equipment" });
        }
      });
    });
    setSearchResults(results);
  };

  const handleProceedToBuy = () => {
    alert("Proceeding to buy " + cart.length + " items!");
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md shadow-md">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center py-4 px-6 md:px-12"
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <img src={GymLogo} alt="SL Gym" className="w-12 h-12 cursor-pointer" />
            <h1 className="text-white text-2xl font-bold">SL Gym</h1>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-white font-semibold">
          {NavbarMenu.map((item) => (
            <li key={item.id}>
              {item.title === "Contact" ? (
                <Link
                  to="/contact"
                  className="cursor-pointer hover:bg-orange-500/80 px-3 py-1 rounded transition duration-300"
                >
                  {item.title}
                </Link>
              ) : (
                <ScrollLink
                  to={item.link.replace("#", "")}
                  smooth={true}
                  duration={500}
                  className="cursor-pointer hover:bg-orange-500/80 px-3 py-1 rounded transition duration-300"
                >
                  {item.title}
                </ScrollLink>
              )}
            </li>
          ))}
        </ul>

        {/* Icons + Search + Cart */}
        <div className="hidden md:flex items-center gap-4 relative">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="px-3 py-2 rounded-md text-black focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              className="absolute right-1 top-1 px-2 py-1 text-black font-bold"
              onClick={handleSearch}
            >
              🔍
            </button>

            {searchResults.length > 0 && (
              <div className="absolute right-0 mt-2 w-80 bg-black/90 text-white rounded-lg shadow-lg p-2 max-h-80 overflow-y-auto z-50 backdrop-blur-md border border-gray-700">
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    className="p-2 border-b border-gray-700 cursor-pointer hover:bg-orange-500/60 rounded-md transition"
                    onClick={() => {
                      setModalItem(item);
                      setSearchResults([]);
                      setSearchQuery("");
                    }}
                  >
                    <p className="font-semibold">
                      {item.type === "Program" ? item.title : item.name}
                    </p>
                    {item.type === "Program" && item.subscription && (
                      <p className="text-gray-300 text-sm">
                        Subscription: {item.subscription}
                      </p>
                    )}
                    <p className="text-gray-300 text-sm">
                      Price: {item.price} | {item.type}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Login */}
          <Link
            to="/login"
            className="bg-orange-500 text-white font-semibold px-6 py-2 rounded-md hover:bg-orange-600 duration-200 shadow-md"
          >
            Login
          </Link>

          {/* Cart */}
          <div className="relative">
            <PiShoppingCartThin
              className="text-white text-2xl cursor-pointer"
              onClick={() => setCartOpen(!cartOpen)}
            />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                {cart.length}
              </span>
            )}

            {cartOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-black/90 text-white rounded-lg shadow-lg p-4 z-50 backdrop-blur-md border border-gray-700">
                {cart.length === 0 ? (
                  <p className="text-gray-300">Cart is empty</p>
                ) : (
                  <div className="flex flex-col gap-2 max-h-96 overflow-y-auto">
                    {cart.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center border-b border-gray-700 pb-2 cursor-pointer hover:bg-orange-500/60 rounded-md transition"
                        onClick={() => setModalItem(item)}
                      >
                        <div>
                          <p className="font-semibold">
                            {item.type === "Program" ? item.title : item.name}
                          </p>
                          {item.type === "Program" && item.subscription && (
                            <p className="text-gray-300 text-sm">
                              Subscription: {item.subscription}
                            </p>
                          )}
                          <p className="text-gray-300 text-sm">Price: {item.price}</p>
                        </div>
                        <button
                          className="text-red-500 font-bold"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFromCart(index);
                          }}
                        >
                          &times;
                        </button>
                      </div>
                    ))}
                    <button
                      className="mt-4 w-full bg-orange-500 text-white font-bold py-2 rounded hover:bg-orange-600 transition"
                      onClick={handleProceedToBuy}
                    >
                      Proceed to Buy
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-4">
          <button
            className="text-white text-2xl"
            onClick={() => setOpen(!open)}
          >
            <MdMenu />
          </button>
        </div>
      </motion.div>

      {/* Responsive Menu */}
      <ResponsiveMenu open={open} onLinkClick={() => setOpen(false)} />

      {/* Modal */}
      {modalItem && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50 backdrop-blur-md">
          <div className="bg-black/90 text-white rounded-lg p-6 w-11/12 md:w-1/2 relative shadow-lg border border-gray-700">
            <button
              className="absolute top-2 right-2 text-red-500 text-xl font-bold"
              onClick={() => setModalItem(null)}
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-2">
              {modalItem.type === "Program" ? modalItem.title : modalItem.name}
            </h2>
            {modalItem.type === "Program" && modalItem.subscription && (
              <p className="text-gray-300 mb-1">
                Subscription: {modalItem.subscription}
              </p>
            )}
            <p className="text-gray-300 mb-1">Price: {modalItem.price}</p>
            <p className="text-gray-300 mb-1">{modalItem.description}</p>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
