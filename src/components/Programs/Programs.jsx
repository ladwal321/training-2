import React, { useState } from "react";
import { ProgramsData } from "../../mockData/data";

const Programs = ({ addToCart }) => {
  const categories = Object.keys(ProgramsData);
  const [activeCategory, setActiveCategory] = useState("Yoga");

  const handleAddToCart = (plan) => {
    addToCart({ ...plan, type: "Program" });
  };

  return (
    <section id="programs" className="py-10 px-5 bg-black/90 backdrop-blur-md">
      <h2 className="text-3xl font-bold text-center mb-8 text-white">
        Our Programs
      </h2>

      {/* Category Tabs */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-md font-semibold transition
              ${
                activeCategory === category
                  ? "bg-orange-500 text-white shadow-lg"
                  : "bg-gray-200 text-gray-800 hover:bg-orange-400 hover:text-white"
              }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Programs Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {ProgramsData[activeCategory].map((plan) => (
          <div
            key={plan.id}
            className="rounded-xl shadow-lg overflow-hidden transition transform hover:scale-105 bg-black/80 backdrop-blur-sm duration-300"
          >
            <img
              src={plan.image}
              alt={plan.title}
              className="w-full h-48 object-cover opacity-80"
            />
            <div className="p-4 text-white">
              <h4 className="text-xl font-bold mb-2">{plan.title}</h4>
              <p className="mb-2 text-gray-300">{plan.description}</p>
              <p className="font-semibold mb-1">{plan.price}</p>
              {plan.subscription && (
                <p className="text-gray-300 text-sm mb-3">
                  Subscription: {plan.subscription}
                </p>
              )}

              <button
                className="w-full px-3 py-2 rounded-md font-semibold transition
                           bg-orange-500 text-white hover:bg-orange-600 hover:shadow-lg
                           duration-300"
                onClick={() => handleAddToCart(plan)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;
