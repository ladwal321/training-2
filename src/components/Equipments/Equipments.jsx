// src/components/Equipments/Equipments.jsx
import React, { useState } from "react";
import { EquipmentData } from "../../mockData/data";

const Equipments = ({ addToCart }) => {
  const categories = Object.keys(EquipmentData);
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section
      id="equipments"
      className="py-10 px-5 bg-black/90 backdrop-blur-md min-h-screen"
    >
      <h2 className="text-3xl font-bold text-center mb-8 text-white">
        Our Equipments
      </h2>

      {/* 🟠 Category Tabs */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-md font-semibold transition-all duration-300
              ${
                activeCategory === category
                  ? "bg-orange-500 text-white shadow-lg scale-105"
                  : "bg-gray-200 text-gray-800 hover:bg-orange-400 hover:text-white hover:scale-105"
              }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 🏋️ Equipments Grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
        {EquipmentData[activeCategory].map((item) => (
          <div
            key={item.id}
            className="rounded-xl shadow-lg overflow-hidden transition-transform duration-300 transform hover:scale-105 bg-black/80 backdrop-blur-sm border border-orange-500/40"
          >
            {/* 🖼️ Equipment Image */}
            <div className="bg-white flex justify-center items-center h-52">
              <img
                src={item.image}
                alt={item.name}
                className="object-contain h-full w-auto p-3 transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* 🧾 Equipment Details */}
            <div className="p-4 text-white">
              <h4 className="text-xl font-bold mb-2">{item.name}</h4>
              <p className="mb-2 text-gray-300">{item.description}</p>
              <p className="font-semibold mb-4 text-orange-400">{item.price}</p>

              {/* 🟠 Add to Cart Button */}
              <button
                className="w-full px-4 py-2 rounded-md font-semibold transition-all duration-300
                           bg-orange-500 text-white hover:bg-orange-600 hover:shadow-lg active:scale-95"
                onClick={() =>
                  addToCart && addToCart({ ...item, type: "Equipment" })
                }
              >
                Add to Cart / Suggest
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Equipments;
